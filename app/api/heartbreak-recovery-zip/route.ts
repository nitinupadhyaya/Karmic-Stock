// app/api/prescription-pdf/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts, PDFName } from 'pdf-lib';
import path from 'path';
import fs from 'fs';
import archiver from 'archiver';
import { Readable } from 'stream';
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
function buildAudioUrl(path: string) {
  // e.g. path = '/Audio/Day1/D1Morning.mp3'
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://therelationshipslab.com';
  return new URL(path, base).toString();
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

type DayProtocol = {
  title: string;
  anchor: string;
  felt: string[];
  body: string[];
  morning: string;
  morningAudio?: string;
  afternoon: string;
  afternoonAudio?: string;
  evening: string;
  eveningAudio?: string;
  wisdom: string;
  bridge: string;
};


async function generateQrPng(url: string) {
  // Use localhost for dev, deployed URL for production
  const baseUrl = process.env.NODE_ENV === 'production' 
    ? 'https://therelationshipslab.com' 
    : 'http://localhost:3000';
    
  const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;
  
  return QRCode.toBuffer(fullUrl, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 120,
  });
}



export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;

  const name = (searchParams.get('name') || 'Friend').trim();
  const email = searchParams.get('email'); // optional
  const allowContact = searchParams.get('allowContact') === 'true';


  const startDateStr = searchParams.get('startDate'); // yyyy-mm-dd or undefined

    // 🌍 Geography from Vercel headers (null on localhost)
  const country = req.headers.get('x-vercel-ip-country');
  const region = req.headers.get('x-vercel-ip-country-region');
  const city = req.headers.get('x-vercel-ip-city');

  

  const pdfDoc = await PDFDocument.create();
  const pageSize: [number, number] = [595, 842]; // A4 (pt)

  

  // Embed fonts once
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  /* ---------- COVER PAGE ---------- */
  let page = pdfDoc.addPage(pageSize);
let { height } = page.getSize();

/* ---------- BACKGROUND ACCENT (ABSOLUTE) ---------- */
page.drawRectangle({
  x: 0,
  y: height - 240,
  width: 595,
  height: 240,
  color: rgb(0.99, 0.96, 0.92),
});

/* ---------- PROTOCOL BADGE (ABSOLUTE) ---------- */
page.drawRectangle({
  x: 420,
  y: height - 120,
  width: 130,
  height: 32,
  borderColor: rgb(0.92, 0.35, 0.05),
  borderWidth: 1,
});

page.drawText('STABILISATION PROTOCOL', {
  x: 426,
  y: height - 108,
  size: 9,
  font: fontBold,
  color: rgb(0.92, 0.35, 0.05),
});

/* ---------- CONTENT FLOW START ---------- */
let y = height - 140;

/* ---------- TITLE ---------- */
page.drawText('7-Day Emotional Reset', {
  x: 60,
  y,
  size: 32,
  font: fontBold,
  color: rgb(0.1, 0.12, 0.16),
});

y -= 36;

page.drawText('A guided stabilisation and clarity prescription', {
  x: 60,
  y,
  size: 14,
  font: fontRegular,
  color: rgb(0.4, 0.45, 0.55),
});

/* ---------- PREPARED FOR CARD ---------- */
y -= 48;

const cardHeight = 72;

page.drawRectangle({
  x: 60,
  y: y - cardHeight,
  width: 470,
  height: cardHeight,
  color: rgb(1, 1, 1),
  borderColor: rgb(0.85, 0.88, 0.92),
  borderWidth: 1,
});

page.drawText('Prepared for', {
  x: 80,
  y: y - 24,
  size: 10,
  font: fontRegular,
  color: rgb(0.6, 0.65, 0.75),
});

page.drawText(name || 'Friend', {
  x: 80,
  y: y - 48,
  size: 20,
  font: fontBold,
  color: rgb(0.92, 0.35, 0.05),
});

if (startDateStr) {
  const day1Label = getDayDateLabel(startDateStr, 1);
  if (day1Label) {
    page.drawText(`Start date: ${day1Label}`, {
      x: 320,
      y: y - 44,
      size: 11,
      font: fontRegular,
      color: rgb(0.25, 0.3, 0.4),
    });
  }
}

/* Move y below card */
y -= cardHeight + 32;

/* ---------- COVER DESCRIPTION ---------- */
const coverPara =
  'This short-term protocol is designed to stabilise the nervous system, reduce emotional overwhelm, and restore clarity following relationship disruption.';

y = drawWrappedText(
  page,
  coverPara,
  60,
  y,
  470,
  10,
  fontRegular,
  rgb(0.29, 0.34, 0.45)
) - 10;



function drawAudioLink(
  page: any,
  font: any,
  x: number,
  y: number,
  url?: string,
  label = 'Audio Link'
) {
  if (!url) return;

  const textSize = 10;

  // Draw visible label
  page.drawText(label, {
    x,
    y,
    size: textSize,
    font,
    color: rgb(0.15, 0.35, 0.75),
  });

  const textWidth = font.widthOfTextAtSize(label, textSize);

  const context = page.doc.context;

  // Create link annotation
  const linkAnnotation = context.register(
    context.obj({
      Type: 'Annot',
      Subtype: 'Link',
      Rect: [x, y, x + textWidth, y + textSize + 2],
      Border: [0, 0, 0],
      A: {
        Type: 'Action',
        S: 'URI',
        URI: url,
      },
    })
  );

  // Get existing annotations safely
  const existingAnnots = page.node.get(PDFName.of('Annots'));

  if (existingAnnots) {
    existingAnnots.push(linkAnnotation);
  } else {
    page.node.set(
      PDFName.of('Annots'),
      context.obj([linkAnnotation])
    );
  }
}

/* ---------- FOOTER ---------- */
page.drawText(
  'The Relationships Lab · Confidential · Educational support',
  {
    x: 60,
    y: 40,
    size: 9,
    font: fontRegular,
    color: rgb(0.64, 0.69, 0.77),
  }
);

/* ---------- DAY CONTENT ---------- */

const days: DayProtocol[] = [
    {
    title: 'Day 1 — Stabilising the System',
    anchor: 'Anchor- Nothing needs to be decided today.',
    felt: [
      'Your chest may feel tight even when nothing is happening.',
      'Thoughts may loop without resolution.',
      'There may be an urge to fix, explain, or reach out immediately.',
      'Rest can feel difficult, even when you are exhausted.',
    ],
    body: [
      'Right now, your nervous system is responding as if there is danger.',
      'This is not weakness — it is biology.',
      'Today is about safety, not understanding. Intensity reduces before clarity emerges.',
    ],
    morningAudio: 'https://therelationshipslab.com/Audio/Day1/D1Morning.mp3',
    afternoonAudio: 'https://therelationshipslab.com/Audio/Day1/D1Afternoon.mp3',
    eveningAudio: 'https://therelationshipslab.com/Audio/Day1/D1Evening.mp3',

    morning:
      'Grounding audio to settle breath, posture, and internal alarm signals.',
    afternoon:
      'A brief cognitive pause — learning to notice thoughts without engaging them.',
    evening:
      'Gentle emotional integration so the day can close without suppression.',
    wisdom:
      'Yoga is skill in action — but skill begins with steadiness. (Bhagavad Gita 2.50)',
    bridge:
      'In both modern psychology and the Gita, steadiness is not moral advice — it is functional. When the body settles, the mind naturally becomes more accurate. We are not chasing wisdom today — we are allowing it to return.',
  },
  {
    title: 'Day 2 — Reducing Emotional Reactivity',
    anchor: 'Anchor- Feelings can move without being acted on.',
    felt: [
      'Emotions may feel urgent and overwhelming.',
      'Small triggers can create strong internal reactions.',
    ],
    body: [
      'Strong emotions are signals, not instructions.',
      'Today we help the mind create space between feeling and response.',
    ],
    morningAudio: 'https://therelationshipslab.com/Audio/Day2/D2Morning.mp3',
    afternoonAudio: 'https://therelationshipslab.com/Audio/Day2/D2Afternoon.mp3',
    eveningAudio: 'https://therelationshipslab.com/Audio/Day2/D2Evening.mp3',

    morning:
      'Breath-led regulation to reduce sympathetic nervous system activation.',
    afternoon:
      'Identifying what is happening versus what is feared.',
    evening:
      'Allowing emotions to pass without story-building.',
    wisdom:
      'One who is not disturbed by sorrow and does not chase pleasure is fit for clarity. (Gita 2.56)',
    bridge:
      'Not reacting does not mean suppressing what you feel. It means letting the feeling complete its natural cycle without adding fuel. It means the ability to feel without being compelled to act.',
  },
    {
      title: 'Day 3 — Restoring Perspective',
      anchor: 'Anchor- This feeling is part of my experience, not all of it.',
      felt: [
      'The mind may obsess over specific memories or what-if scenarios.',
      'The world outside the loss may feel gray, distant, or irrelevant.',
      'You may feel defined by this rejection, forgetting who you were before.',
      ],
      body: [
      'Acute grief can create cognitive tunneling—your brain hyper-focuses on the loss to solve the problem.',
      'Today we gently widen the aperture. We acknowledge the pain without letting it become the entire horizon.',
      ],
      morningAudio: 'https://therelationshipslab.com/Audio/Day3/D3Morning.mp3',
    afternoonAudio: 'https://therelationshipslab.com/Audio/Day3/D3Afternoon.mp3',
    eveningAudio: 'https://therelationshipslab.com/Audio/Day3/D3Evening.mp3',

      morning: 'Sensory expansion—moving attention from internal thoughts to external environment.',
      afternoon: 'Cognitive reframing: distinguishing between the event (the breakup) and the self (the experiencer).',
      evening: 'Releasing the need to figure-it-out for tonight. Resting in the unknown.',
      wisdom: 'The contact of senses with their objects creates cold and heat, pleasure and pain. They come and go; they are impermanent. Endure them bravely. (Gita 2.14)',
      bridge:
      'Psychology calls this de-centering—realizing that an emotion is a passing weather event, not the sky. The Gita frames this as Titiksha (endurance): watching the wave rise and fall without drowning in it.',
    },
    {
      title: 'Day 4 — Reclaiming Inner Agency',
      anchor: 'Anchor- I can influence my state, one step at a time.',
      felt: [
      'You may feel powerless, as if your happiness is entirely in someone elses hands.',
      'Routine tasks may feel surprisingly heavy or pointless.',
      'There is a temptation to wait for them to fix how you feel.',
      ],
      body: [
            'Heartbreak can trigger learned helplessness - We wait for someone to rescue us.', 
            'Today is about Self-Efficacy. We begin to take back small, reliable influence over your nervous system.',
      ],
      morningAudio: 'https://therelationshipslab.com/Audio/Day4/D4Morning.mp3',
    afternoonAudio: 'https://therelationshipslab.com/Audio/Day4/D4Afternoon.mp3',
    eveningAudio: 'https://therelationshipslab.com/Audio/Day4/D4Evening.mp3',

      morning: 'Physiological reset—using posture and movement to signal capability to the brain.',
      afternoon: 'The Circle of Control audit—focusing energy only on what you can change right now.',
      evening: 'Validating your own survival. Trusting your ability to hold yourself.',
      wisdom: 'Lift yourself by yourself; do not let yourself fall. For the self is the friend of the self, and the self is the enemy of the self. (Gita 6.5)',
      bridge:
      'In CBT, this is moving from an External Locus of Control (they control my mood) to an Internal Locus (I influence my state). The Gita calls this Atma-Jaya—victory over the self. You are your own rescuer.',
    },
    {
      title: 'Day 5 — Language & Meaning',
      anchor: 'Anchor- I will speak to myself with grace and love.',
       felt: [
      'The inner critic may be loud, blaming you for the past.',
      'You may feel a desperate urge to vent or explain your side of the story.',
      'Words may feel confused, circling around the same painful loop.',
      ],
      body: [
        'Language shapes reality. Using harsh words (I am broken, I am unlovable) inflames the emotional wound.',
        'Today we practice Ahimsa (non-violence) in how we speak to ourselves.',
      ],
      morningAudio: 'https://therelationshipslab.com/Audio/Day5/D5Morning.mp3',
    afternoonAudio: 'https://therelationshipslab.com/Audio/Day5/D5Afternoon.mp3',
    eveningAudio: 'https://therelationshipslab.com/Audio/Day5/D5Evening.mp3',


      morning: 'Silence (Mauna) practice to observe the quality of inner chatter before engaging.',
      afternoon: 'Narrative correction—replacing permanent language with temporary language.',
      evening: 'Speaking to the inner self with the kindness you would offer a child.',
      wisdom:
        'Speech that is truthful, pleasant, beneficial, and not causing distress is the austerity of speech. (Gita 17.15)',
      bridge:
      'Neuroscience shows that harsh self-talk keeps the amygdala active. Gentle, truthful speech soothes it. As the Gita suggests, truth (Satya) must be paired with kindness (Priya) to be healing.',  
    },
    {
      title: 'Day 6 — Forward Orientation',
      anchor: 'Anchor- Small actions today support my future self.',
      felt: [
      'Looking forward may feel exhausting or empty.',
      'Nostalgia may try to pull you backward into idealized memories.',
      'You may fear that moving on means forgetting or losing them completely.',
      ],
      body: [
        'Healing is not a passive waiting game; it is an active reconstruction.',
        'We do not wait to feel better to act; we act to feel better. This is a form of behavioral activation.',
        'Moving forward does not erase what mattered.',
      ],
      morningAudio: 'https://therelationshipslab.com/Audio/Day6/D6Morning.mp3',
    afternoonAudio: 'https://therelationshipslab.com/Audio/Day6/D6Afternoon.mp3',
    eveningAudio: 'https://therelationshipslab.com/Audio/Day6/D6Evening.mp3',

      morning: 'Visualizing a future version of yourself who is peaceful and whole.',
      afternoon: 'Micro-action: Doing one small thing for your future self (not your past self).',
      evening: 'Cutting the energetic cord—releasing the day without carrying its residue.',
      wisdom: 'Perform your duty (Dharma) abandoning attachment to success or failure. Such equanimity is called Yoga. (Gita 2.48)',
      bridge:
      'Anxiety comes from obsessing over the outcome (Will I be happy?). The Gita advises focusing entirely on the action itself. When you focus on the doing, the anxiety of the result fades.',  
    },
    {
      title: 'Day 7 — Integration & Continuity',
      anchor: 'Anchor- I trust my ability to meet what arises.',
      felt: [
      'You may feel lighter, but also fragile—like an innocent child',
      'There is a fear that the pain will return with full force.',
      'A sense of bittersweet acceptance begins to emerge.',
      ],
      body: [
        'You have completed the acute phase. Now we move to maintenance.',
        'Integration means you are no longer defined by the wound, but by how you healed it.',
        'Some tenderness may remain — that does not mean you are fragile.',
      ],
      morningAudio: 'https://therelationshipslab.com/Audio/Day7/D7Morning.mp3',
    afternoonAudio: 'https://therelationshipslab.com/Audio/Day7/D7Afternoon.mp3',
    eveningAudio: 'https://therelationshipslab.com/Audio/Day7/D7Evening.mp3',


      morning: 'Reviewing the toolkit: Knowing you have the skills to handle waves if they come.',
      afternoon: 'Defining your new Dharma—where do you want to direct your love now?',
      evening: 'Final seal of gratitude—not for the heartbreak, but for your own resilience.',
      wisdom: 'For one who has subdued the senses and possesses a tranquil mind, peace is established. (Gita 2.65)',
      bridge:
      'Psychological resilience is not the absence of pain, but the confidence that you can metabolize it. You have moved from chaos to Prasada (grace/clarity). The work continues, but the storm has passed.',  
    },
];

 // Generating QR code for each audio file
  // Collect all unique audio URLs across days
  const audioUrlSet = new Set<string>();
  days.forEach((d) => {
  if (d.morningAudio) audioUrlSet.add(d.morningAudio);
  if (d.afternoonAudio) audioUrlSet.add(d.afternoonAudio);
  if (d.eveningAudio) audioUrlSet.add(d.eveningAudio);
  });

// Map URL -> embedded PDF image
  const audioQrImages = new Map<string, any>();

  for (const url of audioUrlSet) {
  const qrBuf = await generateQrPng(url);
  const qrImage = await pdfDoc.embedPng(qrBuf); // pdf-lib embed
  audioQrImages.set(url, qrImage);
  }


  days.forEach((day, index) => {
  page = pdfDoc.addPage(pageSize);
  ({ height } = page.getSize());
  y = height - 80;

  // ✅ COMPUTE TITLE FIRST (FIXES ERROR)
  const dateLabel = getDayDateLabel(startDateStr, index + 1);
  const fullTitle = dateLabel
    ? `${day.title} · ${dateLabel}`
    : day.title;

  /* ===============================
     DAY TITLE
  =============================== */

  page.drawText(fullTitle, {
    x: 60,
    y,
    size: 18,
    font: fontBold,
    color: rgb(0.1, 0.12, 0.16),
  });

  y -= 24;

  /* ===============================
     DIVIDER
  =============================== */

  page.drawLine({
    start: { x: 60, y },
    end: { x: 530, y },
    thickness: 0.5,
    color: rgb(0.9, 0.9, 0.9),
  });

  y -= 18;

  /* ===============================
   ANCHOR LINE (DAY SPINE)
=============================== */

const anchorTopY = y;

// Soft background band
page.drawRectangle({
  x: 60,
  y: y - 28,
  width: 470,
  height: 28,
  color: rgb(0.99, 0.96, 0.92), // same warm neutral as cover accent
});

// Anchor text
page.drawText(day.anchor, {
  x: 80,
  y: y - 18,
  size: 13,
  font: fontItalic,
  color: rgb(0.15, 0.18, 0.25),
});

// Optional subtle left bar (visual continuity with wisdom)
page.drawRectangle({
  x: 60,
  y: y - 28,
  width: 4,
  height: 28,
  color: rgb(0.98, 0.77, 0.24), // soft gold
});

// Move cursor below anchor
y -= 44;


  /* ===============================
     WHAT TODAY MAY FEEL LIKE
  =============================== */

  page.drawText('What today may feel like', {
    x: 60,
    y,
    size: 12,
    font: fontBold,
    color: rgb(0.92, 0.35, 0.05),
  });

  y -= 18;

  day.felt.forEach((f) => {
    y =
      drawWrappedText(
        page,
        `• ${f}`,
        70,
        y,
        360,
        10,
        fontRegular,
        rgb(0.18, 0.21, 0.3)
      ) - 4;
  });

  y -= 14;

  /* ===============================
     CORE EXPLANATION
  =============================== */

  day.body.forEach((para) => {
    y =
      drawWrappedText(
        page,
        para,
        60,
        y,
        470,
        10,
        fontRegular,
        rgb(0.18, 0.21, 0.3)
      ) - 10;
  });

  y -= 10;

  /* ===============================
     DAILY RHYTHM (WITH COLOUR STRIP)
  =============================== */

  page.drawText('Daily rhythm', {
    x: 60,
    y,
    size: 11,
    font: fontBold,
    color: rgb(0.92, 0.35, 0.05),
  });

  y -= 18;

  const rhythmItems = [
    { label: 'Morning', color: rgb(0.98, 0.77, 0.24) },   // amber
    { label: 'Afternoon', color: rgb(0.45, 0.5, 0.6) },  // slate
    { label: 'Evening', color: rgb(0.9, 0.4, 0.5) },     // rose
  ];

  rhythmItems.forEach((r, i) => {
    page.drawRectangle({
      x: 60 + i * 155,
      y,
      width: 140,
      height: 18,
      color: r.color,
      opacity: 0.15,
    });

    page.drawText(r.label, {
      x: 60 + i * 155 + 10,
      y: y + 5,
      size: 10,
      font: fontBold,
      color: rgb(0.2, 0.25, 0.35),
    });
  });

  y -= 48;

  /* ===============================
     MORNING / AFTERNOON / EVENING
  =============================== */

  const blocks = [
  { label: 'Morning', text: day.morning, audio: day.morningAudio },
  { label: 'Afternoon', text: day.afternoon, audio: day.afternoonAudio },
  { label: 'Evening', text: day.evening, audio: day.eveningAudio },
];


  blocks.forEach((b) => {

 const rowY = y;

  page.drawText(`${b.label}:`, {
    x: 60,
    y: rowY,
    size: 12,
    font: fontBold,
    color: rgb(0.92, 0.35, 0.05),
  });

  // 🎵 Audio icon + link (right-aligned)
  // QR code for this audio (if available)
   if (b.audio) {
    const qrImg = audioQrImages.get(b.audio);
    if (qrImg) {
      const qrSize = 36; // slightly smaller for better proportion

      page.drawText('Scan to listen', {
      x: 455,               // align with QR x
      y: rowY,            // slightly above the QR top
      size: 7,
      font: fontRegular,
      color: rgb(0.18, 0.21, 0.3),
    });

      page.drawImage(qrImg, {
        x: 455,           // nudged left slightly
        y: rowY - qrSize - 4, // center vertically with label
        width: qrSize,
        height: qrSize,
      });
    }
  }


  y -= 28;

  y =
    drawWrappedText(
      page,
      b.text,
      80,
      y,
      360,
      10,
      fontRegular,
      rgb(0.18, 0.21, 0.3)
    ) - 12;
});

  y -= 16;

  /* ===============================
     WHY THIS MATTERS + WISDOM
  =============================== */

  page.drawText('Why this matters', {
    x: 60,
    y,
    size: 12,
    font: fontBold,
    color: rgb(0.92, 0.35, 0.05),
  });

  y -= 16;

  y =
    drawWrappedText(
      page,
      day.bridge,
      60,
      y,
      470,
      10,
      fontRegular,
      rgb(0.18, 0.21, 0.3)
    ) - 10;

  const wisdomTop = y;

  y =
    drawWrappedText(
      page,
      `“${day.wisdom}”`,
      70,
      y,
      440,
      11,
      fontItalic,
      rgb(0.35, 0.4, 0.5)
    ) - 6;

  page.drawRectangle({
    x: 60,
    y,
    width: 4,
    height: wisdomTop - y,
    color: rgb(0.98, 0.77, 0.24),
  });


drawWrappedText(
  page,
  day.anchor,
  300,
  40,
  230,
  9,
  fontItalic,
  rgb(0.75, 0.78, 0.82)
);

  page.drawText('The Relationships Lab · Educational support', {
    x: 60,
    y: 40,
    size: 9,
    font: fontRegular,
    color: rgb(0.64, 0.69, 0.77),
  });
});



  /* ---------- CLOSING PAGE ---------- */

  page = pdfDoc.addPage(pageSize);
  ({ height } = page.getSize());
  y = height - 80;

  page.drawText('After the 7 days', {
    x: 60,
    y,
    size: 18,
    font: fontBold,
    color: rgb(0.1, 0.12, 0.16),
  });

  y -= 30;

  // --- Closing reflections ---
const closingMain = [
  'You may notice emotional intensity has reduced, thinking has slowed, and responses feel less reactive.',
  'This does not mean the journey is complete — only that the ground beneath you is steadier.',
];

closingMain.forEach((para) => {
  y = drawWrappedText(
    page,
    para,
    60,
    y,
    470,
    12,
    fontRegular,
    rgb(0.18, 0.21, 0.3)
  ) - 12;
});

// Space before support section
y -= 20;

// --- Support heading ---
page.drawText('Need personal 1-on-1 support?', {
  x: 60,
  y,
  size: 14,
  font: fontBold,
  color: rgb(0.92, 0.35, 0.05), // warm saffron accent
});

y -= 6;

// Underline
page.drawRectangle({
  x: 60,
  y,
  width: 180,
  height: 1.5,
  color: rgb(0.92, 0.35, 0.05),
});

y -= 20;

const supportText = [
  'This protocol is designed to be gentle and self-paced.',
  'If at any point you feel confused, overwhelmed, or unsure how to apply the guidance, you are welcome to reach out.',
  'A quiet 1-on-1 conversation can help clarify what you’re experiencing and how to proceed safely.',
];

const boxTopY = y;

// Left accent bar (subtle)
page.drawRectangle({
  x: 60,
  y: y - 90,
  width: 4,
  height: 90,
  color: rgb(0.98, 0.77, 0.24), // soft gold
});

// Body text inside the callout
supportText.forEach((para) => {
  y = drawWrappedText(
    page,
    para,
    80,
    y,
    450,
    11,
    fontRegular,
    rgb(0.25, 0.29, 0.38)
  ) - 10;
});

y -= 6;

y = drawWrappedText(
  page,
  'This is not therapy or medical care — just grounded human support.',
  80,
  y,
  450,
  10,
  fontItalic,
  rgb(0.45, 0.5, 0.6)
) - 14;

page.drawText('Contact:', {
  x: 80,
  y,
  size: 11,
  font: fontBold,
  color: rgb(0.18, 0.21, 0.3),
});

page.drawText(
  'admin@therelationshipslab.com  |  WhatsApp: +91 95409 64715',
  {
    x: 140,
    y,
    size: 11,
    font: fontRegular,
    color: rgb(0.18, 0.21, 0.3),
  }
);


  page.drawText(
    'You may repeat grounding practices as needed. If distress persists, professional support is encouraged.',
    {
      x: 60,
      y: 60,
      size: 10,
      font: fontRegular,
      color: rgb(0.64, 0.69, 0.77),
      maxWidth: 470,
    }
  );

  page.drawText('The Relationships Lab · Educational support', {
    x: 60,
    y: 40,
    size: 9,
    font: fontRegular,
    color: rgb(0.64, 0.69, 0.77),
  });

  const pdfBytes = await pdfDoc.save();
  const pdfBuffer = Buffer.from(pdfBytes);

  // --- Create ZIP with PDF + audio ---
  const archive = archiver('zip', { zlib: { level: 9 } });
  archive.append(pdfBuffer, { name: '7-day-prescription.pdf' });

  const audioFiles = getAudioFiles('Heartbreak');
  audioFiles.forEach(f => archive.file(f.filePath, { name: f.zipPath }));

  const zipBuffer: Buffer = await new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    archive.on('data', (chunk: Buffer) => chunks.push(chunk));
    archive.on('error', (err: Error) => reject(err));
    archive.on('end', () => resolve(Buffer.concat(chunks)));

    archive.finalize(); // finalize AFTER registering listeners
  });

  // ✅ Log actual ZIP download (server-confirmed)

const { error } = await supabaseServer
  .from('download_events')
  .insert({
    event_type: 'zip_download',
    access_mode: 'early',
    user_name: name,
    user_email: email,
      allow_contact: allowContact,
      country,
      region,
      city,
  });

if (error) {
  console.error('Supabase insert error:', error);
}


  const safeName = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'friend';

  const zipArray = new Uint8Array(zipBuffer);

return new NextResponse(zipArray, {
  headers: {
    'Content-Type': 'application/zip',
    'Content-Disposition': `attachment; filename="7-day-prescription-${safeName}.zip"`,
  },
});

  
}

/* ---------- HELPER: simple text wrapping ---------- */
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