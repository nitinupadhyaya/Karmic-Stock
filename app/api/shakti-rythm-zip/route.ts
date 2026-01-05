// app/api/prescription-pdf/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts, PDFName } from 'pdf-lib';
import path from 'path';
import fs from 'fs';
import archiver from 'archiver';
import { supabaseServer } from '@/lib/supabase/supabase-server';
import QRCode from 'qrcode';

// Helper to compute date labels
function getDayDateLabel(startDateStr: string | null, dayIndex: number): string | null {
  if (!startDateStr) return null;
  const base = new Date(startDateStr);
  if (Number.isNaN(base.getTime())) return null;
  base.setDate(base.getDate() + (dayIndex - 1));
  return base.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Get all audio files in public/Audio
function buildAudioUrl(p: string) {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://therelationshipslab.com';
  return new URL(p, base).toString();
}

function getAudioFiles(moduleName: string) {
  const audioRoot = path.join(process.cwd(), 'public', 'Audio', moduleName);
  const files: { filePath: string; zipPath: string }[] = [];

  if (!fs.existsSync(audioRoot)) {
    console.warn(`⚠️ Audio module folder not found: ${audioRoot}`);
    return files;
  }

  const entries = fs.readdirSync(audioRoot, { withFileTypes: true });

  entries.forEach(entry => {
    const entryPath = path.join(audioRoot, entry.name);

    // ✅ Case 1: audio files directly inside module folder (Shakti)
    if (entry.isFile() && /\.(mp3|aac)$/i.test(entry.name)) {
      const relativePath = `/Audio/${moduleName}/${entry.name}`;

      files.push({
        filePath: entryPath,
        zipPath: relativePath,
      });

      console.log(`Audio: ${relativePath}`);
    }

    // ✅ Case 2: day folders inside module (Heartbreak)
    if (entry.isDirectory()) {
      const dayFiles = fs
        .readdirSync(entryPath, { withFileTypes: true })
        .filter(f => f.isFile() && /\.(mp3|aac)$/i.test(f.name));

      dayFiles.forEach(file => {
        const relativePath = `/Audio/${moduleName}/${entry.name}/${file.name}`;

        files.push({
          filePath: path.join(entryPath, file.name),
          zipPath: relativePath,
        });

        console.log(`Audio: ${relativePath}`);
      });
    }
  });

  return files;
}

async function drawVisualPanel(
  pdfDoc: PDFDocument,
  page: any,
  caption: string,
  imagePath: string,
  x: number,
  y: number,
  width: number,
  font?: any
): Promise<number> {
  const absolutePath = path.join(process.cwd(), 'public', imagePath);

  if (!fs.existsSync(absolutePath)) {
    console.warn(`⚠ Visual missing, skipped: ${imagePath}`);
    return y;
  }

  const imgBytes = fs.readFileSync(absolutePath);
  const img = imagePath.endsWith('.png')
    ? await pdfDoc.embedPng(imgBytes)
    : await pdfDoc.embedJpg(imgBytes);

  const scaledHeight = (img.height / img.width) * width;

  page.drawImage(img, {
    x,
    y: y - scaledHeight,
    width,
    height: scaledHeight,
  });

  let newY = y - scaledHeight - 10;

  if (caption && font) {
    page.drawText(caption, {
      x: x - 40,
      y: newY,
      size: 10,
      font,
      color: rgb(0.45, 0.5, 0.6),
      maxWidth: 575,
    });
    newY -= 18;
  }

  return newY;
}

type DayProtocol = {
  title: string;
  anchor: string;
  felt: string[];
  body: string[];
  morning: string;
  afternoon: string;
  evening: string;
  dayAudioHub: string;
  wisdom: string;
  bridge: string;
  doAvoid: { do: string[]; avoid: string[] };
  visualImage: string;
  visualCaption: string;
};

async function generateQrPng(url: string) {
  const baseUrl = process.env.NODE_ENV === 'production'
    ? 'https://therelationshipslab.com'
    : 'http://localhost:3000';

  const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;

  return QRCode.toBuffer(fullUrl, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 150,
  });
}

// Simple text wrapping
function drawWrappedText(
  page: any,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  fontSize: number,
  font: any,
  color: any
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  words.forEach((word, index) => {
    const testLine = line + (line ? ' ' : '') + word;
    const width = font.widthOfTextAtSize(testLine, fontSize);
    if (width > maxWidth && line) {
      page.drawText(line, { x, y: currentY, size: fontSize, font, color });
      line = word;
      currentY -= fontSize + 4;
    } else {
      line = testLine;
    }

    if (index === words.length - 1) {
      page.drawText(line, { x, y: currentY, size: fontSize, font, color });
    }
  });

  return currentY - fontSize - 4;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;

  const name = (searchParams.get('name') || 'Friend').trim();
  const email = searchParams.get('email');
  const allowContact = searchParams.get('allowContact') === 'true';
  const startDateStr = searchParams.get('startDate');

  const country = req.headers.get('x-vercel-ip-country');
  const region = req.headers.get('x-vercel-ip-country-region');
  const city = req.headers.get('x-vercel-ip-city');

  const pdfDoc = await PDFDocument.create();
  const pageSize: [number, number] = [595, 842]; // A4
  const MARGIN_X = 60;
  const MARGIN_TOP = 80;
  const MARGIN_BOTTOM = 70;

  const PAGE_WIDTH = 595;
  const CONTENT_WIDTH = PAGE_WIDTH - (MARGIN_X * 2); // 475px

  // For image
  const imageWidth = 180;
  const imageX = MARGIN_X + (CONTENT_WIDTH - imageWidth) / 2; // ~207.5

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  /* ---------- COVER PAGE ---------- */
  let page = pdfDoc.addPage(pageSize);
  let { height } = page.getSize();
  let y = height - MARGIN_TOP;

  // Background accent
  page.drawRectangle({
    x: 0,
    y: height - 240,
    width: 595,
    height: 240,
    color: rgb(0.99, 0.96, 0.92),
  });

  // Protocol badge
  page.drawRectangle({
    x: 420,
    y: height - 120,
    width: 130,
    height: 32,
    borderColor: rgb(0.92, 0.35, 0.05),
    borderWidth: 1,
  });
  page.drawText('SHAKTI RHYTHM', {
    x: 426,
    y: height - 108,
    size: 9,
    font: fontBold,
    color: rgb(0.92, 0.35, 0.05),
  });

  // Title
  page.drawText('Shakti Rhythm · 3-Day Companion', {
    x: MARGIN_X,
    y,
    size: 26,
    font: fontBold,
    color: rgb(0.1, 0.12, 0.16),
  });
  page.drawText(
    "Understanding your partner's cyclical emotional landscape",
    {
      x: MARGIN_X,
      y: y - 32,
      size: 13,
      font: fontRegular,
      color: rgb(0.4, 0.45, 0.55),
    }
  );

  y -= 56;

  // Prepared for card
  const cardHeight = 72;
  page.drawRectangle({
    x: MARGIN_X,
    y: y - cardHeight,
    width: 470,
    height: cardHeight,
    color: rgb(1, 1, 1),
    borderColor: rgb(0.85, 0.88, 0.92),
    borderWidth: 1,
  });
  page.drawText('Prepared for', {
    x: MARGIN_X + 20,
    y: y - 24,
    size: 10,
    font: fontRegular,
    color: rgb(0.6, 0.65, 0.75),
  });
  page.drawText(name || 'Friend', {
    x: MARGIN_X + 20,
    y: y - 48,
    size: 20,
    font: fontBold,
    color: rgb(0.92, 0.35, 0.05),
  });
  if (startDateStr) {
    const day1Label = getDayDateLabel(startDateStr, 1);
    if (day1Label) {
      page.drawText(`Start date: ${day1Label}`, {
        x: MARGIN_X + 260,
        y: y - 44,
        size: 11,
        font: fontRegular,
        color: rgb(0.25, 0.3, 0.4),
      });
    }
  }

  y -= cardHeight + 28;

  // Cover description
  const coverPara =
    'This short guide is meant to help men better understand and support their partners through different phases of the menstrual cycle. In the days before and during bleeding, natural hormonal changes can heighten pain, tiredness, and emotional sensitivity. Every woman’s cycle is unique—this PDF offers gentle, general guidance based on a typical 3-day cycle.';
  y = drawWrappedText(
    page,
    coverPara,
    MARGIN_X,
    y,
    470,
    11,
    fontRegular,
    rgb(0.29, 0.34, 0.45)
  );

  // Footer
  page.drawText('The Relationships Lab · Confidential · Educational support', {
    x: MARGIN_X,
    y: 40,
    size: 9,
    font: fontRegular,
    color: rgb(0.64, 0.69, 0.77),
  });

  /* ---------- DAY CONTENT ---------- */
  const days: DayProtocol[] = [
    {
      title: 'Day 1—Her Body Is Working Hard',
      anchor: 'Theme - Energy conservation & physical compassion',
      felt: [
        'You may feel confused by sudden emotional shifts.',
        'Logic may fail to land even when intentions are good.',
        'You may feel an urge to fix, explain, defend, or withdraw.',
        'You may feel responsible for something you don’t fully understand.',
      ],
      body: [
        'Across the menstrual cycle, fluctuations in estrogen and progesterone change how the nervous system processes emotion, memory, and sensory input.',
        'Her body is doing internal work that costs energy — muscle contractions, inflammation response, and hormonal reset. Fatigue can persist even after rest, and discomfort may feel like background noise throughout the day.',
        'During these times, feelings often surface before thoughts. Memory (Chitta) speaks louder than reason (Buddhi).',
        'When emotion is dominant, attempts to reason, reassure, or solve can feel dismissive rather than supportive.',
        'Today is about observing emotional information without turning it into accusation or threat.',
      ],
      morning:
        'Listening practice: choose one interaction today to listen without responding. Notice tone, pace, energy, and body language without correcting, reassuring, or explaining.',
      afternoon:
        'Tracking exercise: privately note what changes through the day and what remains constant beneath the emotion. Observe patterns without drawing conclusions.',
      evening:
        'Completion without resolution: allow the day to end without fixing, concluding, or summarizing the emotional content.',
      dayAudioHub: 'Audio/Shakti/Day1',
      wisdom:
        'When perception is steady, understanding arises naturally. (adapted from Gita 6.26)',
      bridge:
        'In psychology, this capacity is called attunement — sensing before solving. In yogic psychology, this is Pratyahara: withdrawing projection so perception can sharpen.',
      doAvoid: {
        do: [
          'Listen more than you speak; reflect feelings rather than facts.',
          'Lower expectations of output, cheerfulness, and engagement.',
          'Offer warmth, rest, and quiet presence.',
          'Ask once what helps, then remember it.',
        ],
        avoid: [
          'Long travel days.',
          'Physically demanding activities.',
          'Problem-solving her discomfort unless she asks.',
        ],
      },
      visualImage: 'shakti-visuals/Day1.png',
      visualCaption:
        'Day 1: Hormonal shifts increase emotional sensitivity across the cycle.',
    },
    {
      title: 'Day 2—The Mind Is More Permeable',
      anchor: 'Theme - Meaning amplifies, words land deeper',
      felt: [
        'You may feel blamed even when no blame is spoken.',
        'There may be pressure to explain yourself or correct misunderstandings.',
        'Hormonal shifts make emotional memory, tone, and implication more vivid.',
        'Old topics may resurface, or small remarks may feel overblown. This is not irrationality — it’s lowered emotional filtering.',
      ],
      body: [
        'During emotionally sensitive phases, the nervous system seeks safety more than accuracy.',
        'This is a time when co-regulation matters more than clarity.',
        'Attempts to defend, justify, or logically resolve feelings can increase activation rather than calm it.',
        'Your calm presence acts as an external regulator, allowing her nervous system to borrow steadiness.',
        'This does not mean agreeing, fixing, or absorbing emotion — it means staying available without escalation.',
        'In antahkarana terms, Buddhi remains steady while Manas is allowed to move freely.',
      ],
      morning:
        'Grounding practice: before your first interaction today, pause for three slow breaths. Feel your feet, your spine, and your breath before engaging.',
      afternoon:
        'Response delay exercise: when emotion arises, allow a few seconds before replying. Let your body soften before choosing words.',
      evening:
        'Release the role of fixer: notice any urge to resolve her experience and consciously set it down for the night.',
      dayAudioHub: 'Audio/Shakti/Day2',
      wisdom:
        'One who is not shaken by emotional waves stands firm in wisdom. (Gita 2.56)',
      bridge:
        'Attachment research calls this co-regulation — nervous systems stabilising through proximity. Yogic psychology names it Sthira: steadiness without rigidity.',
      doAvoid: {
        do: [
          'Stay physically present and grounded, even if you feel confused.',
          'Reassure her that nothing needs to be solved today.',
        ],
        avoid: [
          'Walking away abruptly or going silent as punishment.',
          'High-stakes relationship discussions.',
        ],
      },
      visualImage: 'shakti-visuals/Day2.png',
      visualCaption: 'Day 2: Co-regulation stabilizes through calm presence.',
    },
    {
      title: 'Day 3—The Need Is Safety',
      anchor: 'Theme - Connection without demand',
      felt: [
        'You may feel unsure how to stay connected without losing yourself.',
        'There may be fear of saying the wrong thing or making things worse.',
        'You may feel pulled between closeness and self-protection.',
        'Desire and comfort may not move together. Physical closeness may be wanted, even as capacity is low.',
      ],
      body: [
        'Masculine and feminine energies often process emotion in opposite directions.',
        'Feminine expression tends toward circulation — speaking, feeling, and releasing.',
        'Masculine processing tends toward containment — understanding, structuring, and resolving.',
        'Conflict arises when one expects the other to process in the same way.',
        'Honouring polarity means allowing difference without withdrawal or collapse.',
        'Your role is not to mirror emotion, but to remain reliably present within it.',
        'In antahkarana terms, Ahamkara softens while Buddhi holds the relational frame.',
      ],
      morning:
        'Boundary clarity: before engaging today, name internally what you can offer — presence, listening, steadiness — and what you cannot (solutions, certainty, fixing).',
      afternoon:
        'Naming presence: use simple statements like "I\'m here" or "I\'m listening" without interpretation or reassurance.',
      evening:
        'Rest together without processing: allow shared space without conversation or emotional work.',
      dayAudioHub: 'Audio/Shakti/Day3',
      wisdom:
        'Established in steadiness, one performs action without attachment. (Gita 2.48)',
      bridge:
        'This is not about perfect communication. It is about energetic reliability — being someone she can feel without managing or moderating herself.',
      doAvoid: {
        do: ['Offer intimacy without expectation; let her initiate physical touch.'],
        avoid: [
          'Pressure of any kind.',
          'Expecting performance or reassurance.',
          'Interpreting “not now” as rejection.',
        ],
      },
      visualImage: 'shakti-visuals/Day3.png',
      visualCaption:
        'Day 3: Masculine steadiness supports feminine circulation.',
    },
  ];

  // Generate QR code for each day hub
  const audioQrImages = new Map<string, any>();
  for (const day of days) {
    const qrBuf = await generateQrPng(day.dayAudioHub);
    const qrImage = await pdfDoc.embedPng(qrBuf);
    audioQrImages.set(day.dayAudioHub, qrImage);
  }

  // Render each day: 2 pages per day
  for (let index = 0; index < days.length; index++) {
    const day = days[index];

    /* ---------- DAY TEXT PAGE ---------- */
    page = pdfDoc.addPage(pageSize);
    ({ height } = page.getSize());
    y = height - MARGIN_TOP;

    const dateLabel = getDayDateLabel(startDateStr, index + 1);
    const fullTitle = dateLabel ? `${day.title} · ${dateLabel}` : day.title;

    // Title
    page.drawText(fullTitle, {
      x: MARGIN_X,
      y,
      size: 18,
      font: fontBold,
      color: rgb(0.1, 0.12, 0.16),
    });
    y -= 22;

    // Divider
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: 530, y },
      thickness: 0.5,
      color: rgb(0.9, 0.9, 0.9),
    });
    y -= 18;

    // Anchor band
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 26,
      width: 470,
      height: 26,
      color: rgb(0.99, 0.96, 0.92),
    });
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 26,
      width: 4,
      height: 26,
      color: rgb(0.98, 0.77, 0.24),
    });
    page.drawText(day.anchor, {
      x: MARGIN_X + 16,
      y: y - 18,
      size: 11,
      font: fontItalic,
      color: rgb(0.15, 0.18, 0.25),
    });
    y -= 40;

    // What today may feel like
    page.drawText('What today may feel like', {
      x: MARGIN_X,
      y,
      size: 12,
      font: fontBold,
      color: rgb(0.92, 0.35, 0.05),
    });
    y -= 18;
    day.felt.forEach((f) => {
      y = drawWrappedText(
        page,
        `• ${f}`,
        MARGIN_X + 10,
        y,
        450,
        10,
        fontRegular,
        rgb(0.18, 0.21, 0.3)
      );
      y -= 4;
    });
    y -= 8;

    // Core explanation
    day.body.forEach((para) => {
      y = drawWrappedText(
        page,
        para,
        MARGIN_X,
        y,
        470,
        10,
        fontRegular,
        rgb(0.18, 0.21, 0.3)
      );
      y -= 8;
    });

    // Why this matters
    y -= 6;
    page.drawText('Why this matters', {
      x: MARGIN_X,
      y,
      size: 12,
      font: fontBold,
      color: rgb(0.92, 0.35, 0.05),
    });
    y -= 16;
    y = drawWrappedText(
      page,
      day.bridge,
      MARGIN_X,
      y,
      470,
      10,
      fontRegular,
      rgb(0.18, 0.21, 0.3)
    );
    y -= 5;

    page.drawRectangle({
      x: MARGIN_X,
      y,
      width: 440,
      height: 1.5,
      color: rgb(0.92, 0.35, 0.05),
      });

    y -= 30;

    // QR + label
    const qrImg = audioQrImages.get(day.dayAudioHub);
    if (qrImg) {
      const qrSize = 90;
      const qrX = imageX;
      const qrY = y - qrSize;

      page.drawText('Scan to access the audio for today', {
        x: qrX-20,
        y: qrY + qrSize + 10,
        size: 10,
        font: fontBold,
        color: rgb(0.18, 0.21, 0.3),
      });

      
      page.drawImage(qrImg, {
        x: qrX,
        y: qrY,
        width: qrSize,
        height: qrSize,
      });

      

      y = qrY - 24;
    }


    // Wisdom block
    y -= 16;
    const wisdomTop = y;
    const wisdomText = `"${day.wisdom}"`;
    const wisdomEndY = drawWrappedText(
      page,
      wisdomText,
      MARGIN_X + 10,
      y,
      450,
      11,
      fontItalic,
      rgb(0.35, 0.4, 0.5)
    );
    page.drawRectangle({
      x: MARGIN_X,
      y: wisdomEndY,
      width: 4,
      height: wisdomTop - wisdomEndY + 4,
      color: rgb(0.98, 0.77, 0.24),
    });

    // Footer
    page.drawText(day.anchor, {
      x: 300,
      y: 40,
      size: 9,
      font: fontItalic,
      color: rgb(0.75, 0.78, 0.82),
      maxWidth: 230,
    });
    page.drawText('The Relationships Lab · Educational support', {
      x: MARGIN_X,
      y: 40,
      size: 9,
      font: fontRegular,
      color: rgb(0.64, 0.69, 0.77),
    });

    /* ---------- DAY VISUAL + QR PAGE ---------- */
    page = pdfDoc.addPage(pageSize);
    ({ height } = page.getSize());
    y = height - MARGIN_TOP;

    // Title (smaller)
    page.drawText(fullTitle, {
      x: MARGIN_X,
      y,
      size: 14,
      font: fontBold,
      color: rgb(0.1, 0.12, 0.16),
    });
    y -= 26;

    // Visual
    y = await drawVisualPanel(
      pdfDoc,
      page,
      day.visualCaption,
      day.visualImage,
      imageX,
      y,
      imageWidth,
      fontRegular
    );
    y -= 20;

    // Daily rhythm
    page.drawText('Daily rhythm', {
      x: MARGIN_X,
      y,
      size: 12,
      font: fontBold,
      color: rgb(0.92, 0.35, 0.05),
    });
    y -= 18;

    const rhythmText = [
      `Morning: ${day.morning}`,
      `Afternoon: ${day.afternoon}`,
      `Evening: ${day.evening}`,
    ];
    rhythmText.forEach((text) => {
      y = drawWrappedText(
        page,
        text,
        MARGIN_X + 10,
        y,
        470,
        10,
        fontRegular,
        rgb(0.18, 0.21, 0.3)
      );
      y -= 6;
    });

    
    // Do / Avoid
    page.drawText('Do / Avoid', {
      x: MARGIN_X,
      y,
      size: 12,
      font: fontBold,
      color: rgb(0.92, 0.35, 0.05),
    });
    y -= 16;
    day.doAvoid.do.forEach((item) => {
      y = drawWrappedText(
        page,
        `DO: ${item}`,
        MARGIN_X + 10,
        y,
        470,
        9,
        fontBold,
        rgb(0.15, 0.5, 0.2)
      );
      y -= 4;
    });
    day.doAvoid.avoid.forEach((item) => {
      y = drawWrappedText(
        page,
        `AVOID: ${item}`,
        MARGIN_X + 10,
        y,
        470,
        9,
        fontRegular,
        rgb(0.7, 0.2, 0.2)
      );
      y -= 4;
    });
    
    
    // Footer
    page.drawText('The Relationships Lab · Educational support', {
      x: MARGIN_X,
      y: 40,
      size: 9,
      font: fontRegular,
      color: rgb(0.64, 0.69, 0.77),
    });
  }

  /* ---------- CLOSING PAGE ---------- */
  page = pdfDoc.addPage(pageSize);
  ({ height } = page.getSize());
  y = height - MARGIN_TOP;

  page.drawText('After the 3 days', {
    x: MARGIN_X,
    y,
    size: 18,
    font: fontBold,
    color: rgb(0.1, 0.12, 0.16),
  });
  y -= 30;

  const closingMain = [
    'One mantra for men: During her monthly rhythm, lower placing demands, lower any sense of urgency, and lower overanalysis.',
    'Your active presence is all that is required. Take care.',
  ];
  closingMain.forEach((para) => {
    y = drawWrappedText(
      page,
      para,
      MARGIN_X,
      y,
      470,
      12,
      fontRegular,
      rgb(0.18, 0.21, 0.3)
    );
    y -= 10;
  });

  y -= 12;
  page.drawText('Need personal 1-on-1 support?', {
    x: MARGIN_X,
    y,
    size: 14,
    font: fontBold,
    color: rgb(0.92, 0.35, 0.05),
  });
  y -= 6;
  page.drawRectangle({
    x: MARGIN_X,
    y,
    width: 220,
    height: 1.5,
    color: rgb(0.92, 0.35, 0.05),
  });
  y -= 20;

  const supportText = [
    'This protocol is designed to be gentle and self-paced.',
    'If at any point you feel confused, overwhelmed, or unsure how to apply the guidance, you are welcome to reach out.',
    'A quiet 1-on-1 conversation can help clarify what you\'re experiencing and how to proceed safely.',
  ];
  page.drawRectangle({
    x: MARGIN_X,
    y: y - 90,
    width: 4,
    height: 90,
    color: rgb(0.98, 0.77, 0.24),
  });
  supportText.forEach((para) => {
    y = drawWrappedText(
      page,
      para,
      MARGIN_X + 20,
      y,
      450,
      11,
      fontRegular,
      rgb(0.25, 0.29, 0.38)
    );
    y -= 8;
  });
  y = drawWrappedText(
    page,
    'This is not therapy or medical care — just grounded human support.',
    MARGIN_X + 20,
    y,
    450,
    10,
    fontItalic,
    rgb(0.45, 0.5, 0.6)
  );

  page.drawText('Contact:', {
    x: MARGIN_X + 20,
    y: y - 16,
    size: 11,
    font: fontBold,
    color: rgb(0.18, 0.21, 0.3),
  });
  page.drawText('admin@therelationshipslab.com | WhatsApp: +91 95409 64715', {
    x: MARGIN_X + 90,
    y: y - 16,
    size: 11,
    font: fontRegular,
    color: rgb(0.18, 0.21, 0.3),
  });

  page.drawText('The Relationships Lab · Educational support', {
    x: MARGIN_X,
    y: 40,
    size: 9,
    font: fontRegular,
    color: rgb(0.64, 0.69, 0.77),
  });

  const pdfBytes = await pdfDoc.save();
  const pdfBuffer = Buffer.from(pdfBytes);

  // Create ZIP
  const archive = archiver('zip', { zlib: { level: 9 } });
  archive.append(pdfBuffer, { name: '3-day-Shakti.pdf' });

  const audioFiles = getAudioFiles('Shakti');
  audioFiles.forEach((f) => archive.file(f.filePath, { name: f.zipPath }));

  const zipBuffer: Buffer = await new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    archive.on('data', (chunk: Buffer) => chunks.push(chunk));
    archive.on('error', (err: Error) => reject(err));
    archive.on('end', () => resolve(Buffer.concat(chunks)));
    archive.finalize();
  });

  // Log download with dev bypass
  let supabaseErrorMessage: string | null = null;
  try {
    const accessMode = process.env.NODE_ENV === 'production' ? 'paid' : 'dev-bypass';
    const { error } = await supabaseServer.from('download_events').insert({
      event_type: 'zip_download',
      access_mode: accessMode,
      module_id: 'shakti-rhythm',
      program_days: 3,
      user_name: name || 'Unknown',
      user_email: email,
      allow_contact: allowContact,
      country,
      region,
      city,
    });

    if (error) {
      console.error('Supabase insert failed:', error);
      supabaseErrorMessage = error.message ?? 'Unknown Supabase error';
    } else {
      console.log('Download event logged for', name);
    }
  } catch (err: any) {
    console.error('Supabase logging exception:', err);
    supabaseErrorMessage = err.message ?? 'Supabase exception';
  }

  const safeName =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'friend';
  const zipArray = new Uint8Array(zipBuffer);

  const headers: Record<string, string> = {
    'Content-Type': 'application/zip',
    'Content-Disposition': `attachment; filename="3-day-Shakti-Rythm-${safeName}.zip"`,
  };
  if (process.env.NODE_ENV !== 'production' && supabaseErrorMessage) {
    headers['x-supabase-error'] = supabaseErrorMessage;
  }

  return new NextResponse(zipArray, { headers });
}
