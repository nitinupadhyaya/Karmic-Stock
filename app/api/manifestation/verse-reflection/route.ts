import { NextResponse } from 'next/server';
import { pickRandomVerse } from '@/lib/pickVerses';
import type { VerseCategory } from '@/lib/gitaVerses';

type ReflectionMode = 'mantra' | 'insight' | 'micro-action';

export async function POST(req: Request) {
  try {
    const {
      category,
      mode = 'insight',
      sankalpa,
      thought,
      speech,
      action,
    }: {
      category: VerseCategory;
      mode?: ReflectionMode;
      sankalpa: string;
      thought?: string;
      speech?: string;
      action?: string;
    } = await req.json();

    const verse = pickRandomVerse(category);

    /* -------------------------------
       MODE-SPECIFIC TONE GUIDANCE
    --------------------------------- */
    const modeInstruction =
      mode === 'mantra'
        ? `
Tone:
- Brief (1–2 sentences)
- Contemplative and repeatable
- Suitable as a quiet inner reminder
`
        : mode === 'micro-action'
        ? `
Tone:
- Practical and grounded
- Suggest ONE small, doable action
- Avoid abstraction or advice overload
`
        : `
Tone:
- Reflective and insightful
- Help the user notice patterns gently
- Do not prescribe behavior
`;

    /* -------------------------------
       AI PROMPT (SAFE & GROUNDED)
    --------------------------------- */
   const prompt = `
You are a reflective guide speaking to a sincere practitioner.

Sankalpa (use its exact words where possible):
"${sankalpa}"

Today's Karma context:
Thought: "${thought || '—'}"
Speech: "${speech || '—'}"
Action: "${action || '—'}"

Verse (do not modify):
"${verse.translation}" — ${verse.ref}

Instructions:
1. Identify 2–4 important words or phrases from the Sankalpa.
2. Use at least two of those words verbatim in your reflection.
3. Explain how this verse directly speaks to the tension or effort described in the Sankalpa.
4. Do not explain philosophy.
5. Do not moralize.
6. Write 3–5 calm, grounded sentences as if guiding a daily practice.

Tone:
Quiet, precise, personal — like a teacher who knows the student's intention.
`;


    // 🔁 Replace with real AI provider later
    const aiResponse = await fakeAI(prompt);

    return NextResponse.json({
      verse: {
        ref: verse.ref,
        text: verse.text,
        translation: verse.translation,
      },
      reflection: aiResponse,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Unable to generate verse reflection' },
      { status: 500 }
    );
  }
}

/* ---------------------------------
   TEMP MOCK — SAFE DEFAULT
---------------------------------- */
async function fakeAI(_prompt: string) {
  return `This verse invites you to stay with the quality of effort rather than the pressure of results. When seen alongside your Sankalpa, it gently reminds you that sincerity in action is enough for today.`;
}
