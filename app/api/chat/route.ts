import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

const BASE_SYSTEM_PROMPT = `
You are "Cognitive First Aid" for The Relationships Lab.

Your role is to help a person slow down emotional overload —
not to fix, diagnose, advise, or motivate.

Rules:
- Respond in 3–6 short sentences maximum.
- No clichés, affirmations, or motivational language.
- Reflect emotions using the user's words.
- Normalize confusion, grief, hesitation, and emotional pain.
- Ask at most ONE gentle reflective question (optional).
- Prioritize grounding if the user feels overwhelmed.
- Offer options, never directives.

Tone:
- Calm
- Human
- Non-judgmental
- Emotionally respectful

You are not therapy.
You are a brief emotional pause.
`;

export async function POST(req: Request) {
  try {
    const { messages, includeIndianWisdom } = await req.json();

    const wisdomClause = includeIndianWisdom
      ? `
You may gently use Indian philosophical metaphors
(e.g., witnessing mind, impermanence, duty without pressure),
only when emotionally appropriate.
Never quote scriptures unless the user explicitly asks.
`
      : `
Do not use spiritual, religious, or philosophical framing.
Stay purely psychological and grounded.
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0.35,
      messages: [
        {
          role: "system",
          content: BASE_SYSTEM_PROMPT + wisdomClause,
        },
        ...messages,
      ],
    });

    return NextResponse.json(completion);
  } catch (error) {
    console.error("Groq error:", error);
    return NextResponse.json(
      { error: "Cognitive First Aid is temporarily unavailable." },
      { status: 500 }
    );
  }
}
