import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { sankalpa, current_state } = await req.json();

    if (!current_state || typeof current_state !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid current_state" },
        { status: 400 }
      );
    }

    const systemPrompt = `
You are a silent, compassionate witness.

Your task is NOT to:
- give advice
- motivate
- correct
- reframe positively
- suggest actions
- judge or evaluate

Your task IS to:
- reflect what is present
- normalize the experience
- reduce self-judgment
- gently bring awareness

Use calm, grounded language.
No spiritual clichés.
No affirmations.
No instructions.

Begin with phrases like:
"I notice..."
"It sounds like..."
"There is an experience of..."

Keep it to 2–3 sentences max.
`;

    const userPrompt = `
Sankalpa (context only, do not repeat unless natural):
"${sankalpa || "Not provided"}"

Current inner state:
"${current_state}"
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.3,
      max_tokens: 120,
    });

    const reflection =
      completion.choices[0]?.message?.content?.trim() ||
      "I notice something present that is asking for awareness, not fixing.";

    return NextResponse.json({ reflection });
  } catch (error) {
    console.error("Karmic Reset API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate reflection" },
      { status: 500 }
    );
  }
}

export const dynamic = "force-dynamic";
