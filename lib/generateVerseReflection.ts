import { pickRandomVerse } from '@/lib/pickVerses';
import type { VerseCategory } from '@/lib/gitaVerses';

type Mode = 'mantra' | 'insight' | 'micro-action';

export async function generateVerseReflection({
  category,
  mode,
  sankalpa,
  thought,
  speech,
  action,
}: {
  category: VerseCategory;
  mode: Mode;
  sankalpa: string;
  thought?: string;
  speech?: string;
  action?: string;
}) {
  const verse = pickRandomVerse(category);

  if (!verse) {
    throw new Error('No verse found for category');
  }

  // MODE TONE
  const modeInstruction =
    mode === 'mantra'
      ? 'Write 1–2 contemplative sentences suitable for repetition.'
      : mode === 'micro-action'
      ? 'Suggest one small, grounded action.'
      : 'Offer a reflective insight without advice or judgment.';

  const prompt = `
You are a reflective guide, not a preacher.

Sankalpa:
"${sankalpa}"

Today's Karma:
Thought: "${thought || '—'}"
Speech: "${speech || '—'}"
Action: "${action || '—'}"

Verse (DO NOT MODIFY):
"${verse.translation}" (${verse.ref})

Rules:
- Do not invent scripture
- Do not moralize
- Use simple language
- 2–4 sentences max

${modeInstruction}
`;

  // TEMP mock — replace with real AI later
  const reflection = await fakeAI(prompt);

  return {
    verse: {
      ref: verse.ref,
      text: verse.text,
      translation: verse.translation,
    },
    reflection,
  };
}

async function fakeAI(_: string) {
  return `This verse invites steadiness in effort. When viewed alongside your Sankalpa, it suggests staying present with what you are doing now, without tightening around results.`;
}
