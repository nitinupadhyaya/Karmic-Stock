// app/api/prescription-pdf/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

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

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;

  const name = (searchParams.get('name') || 'Friend').trim();
  const startDateStr = searchParams.get('startDate'); // yyyy-mm-dd or undefined

  const pdfDoc = await PDFDocument.create();
  const pageSize: [number, number] = [595, 842]; // A4 (pt)

  // Embed fonts once
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  /* ---------- COVER PAGE ---------- */
  let page = pdfDoc.addPage(pageSize);
  let { height } = page.getSize();
  let y = height - 80;

  page.drawText('7-Day Emotional Reset', {
    x: 60,
    y,
    size: 30,
    font: fontBold,
    color: rgb(0.1, 0.12, 0.16),
  });

  y -= 30;
  page.drawText('A guided recovery prescription', {
    x: 60,
    y,
    size: 13,
    font: fontRegular,
    color: rgb(0.4, 0.45, 0.55),
  });

  y -= 60;
  page.drawText('Prepared for', {
    x: 60,
    y,
    size: 9,
    font: fontRegular,
    color: rgb(0.6, 0.65, 0.75),
  });

  y -= 16;
  page.drawText(name || 'Friend', {
    x: 60,
    y,
    size: 20,
    font: fontBold,
    color: rgb(0.92, 0.35, 0.05), // orange-ish
  });

  if (startDateStr) {
    y -= 26;
    const day1Label = getDayDateLabel(startDateStr, 1);
    if (day1Label) {
      page.drawText(`Protocol start date: ${day1Label}`, {
        x: 60,
        y,
        size: 11,
        font: fontRegular,
        color: rgb(0.25, 0.3, 0.4),
      });
    }
  }

  y -= 60;
  const coverPara =
    'This is a short-term stabilisation and clarity protocol designed for moments of emotional disruption following relational loss.';
  drawWrappedText(page, coverPara, 60, y, 470, 12, fontRegular, rgb(0.29, 0.34, 0.45));

  page.drawText(
    'The Relationships Lab · Confidential · Not medical advice',
    {
      x: 60,
      y: 40,
      size: 9,
      font: fontRegular,
      color: rgb(0.64, 0.69, 0.77),
    }
  );

  /* ---------- DAY CONTENT ---------- */

  const days = [
    {
      title: 'Day 1 — Stabilising the System',
      body: [
        'Right now, your nervous system is responding as if there is danger. This is not weakness — it is biology.',
        'Today is about safety, not understanding. We reduce intensity before meaning.',
      ],
      morning:
        'Grounding audio to settle breath, posture, and internal alarm signals.',
      afternoon:
        'A brief cognitive pause — learning to notice thoughts without engaging them.',
      evening: 'Gentle emotional integration so the day can close without suppression.',
      wisdom:
        'Yoga is skill in action — but skill begins with steadiness. (Bhagavad Gita 2.50)',
    },
    {
      title: 'Day 2 — Reducing Emotional Reactivity',
      body: [
        'Strong emotions are signals, not instructions.',
        'Today we help the mind create space between feeling and response.',
      ],
      morning:
        'Breath-led regulation to reduce sympathetic nervous system activation.',
      afternoon: 'Simple reframing: identifying what is happening versus what is feared.',
      evening: 'Allowing emotions to pass without story-building.',
      wisdom:
        'One who is not disturbed by sorrow and does not chase pleasure is fit for clarity. (Gita 2.56)',
    },
    {
      title: 'Day 3 — Restoring Perspective',
      body: [
        'Heartbreak narrows attention.',
        'Today we widen the mental field so the situation can be seen in proportion.',
      ],
      morning: 'Orientation practice — grounding attention in the present moment.',
      afternoon: 'Cognitive expansion: separating identity from circumstance.',
      evening: 'Reflection without judgment or self-blame.',
      wisdom: 'You have authority over action, not over outcomes. (Gita 2.47)',
    },
    {
      title: 'Day 4 — Reclaiming Inner Agency',
      body: ['Loss often creates helplessness.', 'Today we gently reintroduce choice and agency.'],
      morning: 'Body-based confidence reset.',
      afternoon: 'Identifying one controllable domain — thought, word, or action.',
      evening: 'Integrating self-trust without urgency.',
      wisdom: 'Lift yourself by yourself; do not let yourself fall. (Gita 6.5)',
    },
    {
      title: 'Day 5 — Language & Meaning',
      body: [
        'Unprocessed emotion often becomes confused language.',
        'Today we restore clarity in how experience is named.',
      ],
      morning: 'Settling before expression.',
      afternoon: 'Reframing the story without denial or distortion.',
      evening: 'Preparing calm, respectful internal dialogue.',
      wisdom:
        'Speech that is truthful, kind, and beneficial sustains harmony. (Gita 17.15)',
    },
    {
      title: 'Day 6 — Forward Orientation',
      body: [
        'Healing does not mean forgetting.',
        'It means orienting life forward without carrying excess weight.',
      ],
      morning: 'Stability practice to anchor the day.',
      afternoon: 'Clarifying next right action — small and realistic.',
      evening: 'Letting the day conclude without emotional residue.',
      wisdom: 'Act with steadiness, abandoning attachment to results. (Gita 2.48)',
    },
    {
      title: 'Day 7 — Integration & Continuity',
      body: [
        'Today is not an ending — it is a handover.',
        'You are now steadier than when you began.',
      ],
      morning: 'Reinforcing inner calm.',
      afternoon: 'Reviewing insights without rumination.',
      evening: 'Closing reflection and continuity guidance.',
      wisdom: 'From clarity comes peace. (Gita 2.65)',
    },
  ];

  days.forEach((day, index) => {
    page = pdfDoc.addPage(pageSize);
    ({ height } = page.getSize());
    y = height - 80;

    const dateLabel = getDayDateLabel(startDateStr, index + 1);
    const fullTitle = dateLabel ? `${day.title} · ${dateLabel}` : day.title;

    page.drawText(fullTitle, {
      x: 60,
      y,
      size: 18,
      font: fontBold,
      color: rgb(0.1, 0.12, 0.16),
    });

    y -= 30;

    day.body.forEach((para) => {
      y = drawWrappedText(page, para, 60, y, 470, 12, fontRegular, rgb(0.18, 0.21, 0.3)) - 10;
    });

    y -= 10;

    // Daily protocol heading
    page.drawText('Daily protocol', {
      x: 60,
      y,
      size: 11,
      font: fontBold,
      color: rgb(0.92, 0.35, 0.05),
    });

    y -= 20;

    // Morning / Afternoon / Evening
    const blocks = [
      { label: 'Morning', text: day.morning },
      { label: 'Afternoon', text: day.afternoon },
      { label: 'Evening', text: day.evening },
    ];

    blocks.forEach((b) => {
      page.drawText(`${b.label}:`, {
        x: 60,
        y,
        size: 11,
        font: fontBold,
        color: rgb(0.92, 0.35, 0.05),
      });
      y -= 16;
      y = drawWrappedText(page, b.text, 80, y, 450, 11, fontRegular, rgb(0.18, 0.21, 0.3)) - 10;
    });

    y -= 10;

    // Wisdom quote
    const wisdomBoxTop = y;
    const wisdomText = `“${day.wisdom}”`;
    y = drawWrappedText(page, wisdomText, 70, y, 440, 11, fontItalic, rgb(0.35, 0.4, 0.5)) - 6;

    // Decorative left bar
    page.drawRectangle({
      x: 60,
      y: y,
      width: 4,
      height: wisdomBoxTop - y,
      color: rgb(0.98, 0.77, 0.24),
    });

    // Footer note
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

  const closingParas = [
    'You may notice emotional intensity has reduced, thinking has slowed, and responses feel less reactive.',
    'This does not mean the journey is complete — only that the ground beneath you is steadier.',
  ];

  closingParas.forEach((para) => {
    y = drawWrappedText(page, para, 60, y, 470, 12, fontRegular, rgb(0.18, 0.21, 0.3)) - 10;
  });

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

  const pdfBytes = await pdfDoc.save();
  const body = Buffer.from(pdfBytes);

  const safeName =
    name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'friend';

  return new NextResponse(body, {
  headers: {
    'Content-Type': 'application/pdf',
    'Content-Disposition': `attachment; filename="7-day-emotional-reset-${safeName}.pdf"`,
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
