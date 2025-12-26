import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { sankalpa, thought, speech, action } = await req.json();

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "mixtral-8x7b-32768",
        messages: [
          {
            role: "system",
            content: `
You reflect on alignment between Sankalpa and Karma.

Rules:
- Do not judge or score.
- Do not predict outcomes.
- Do not give instructions.
- Reflect alignment or tension gently.

Tone:
- calm
- compassionate
- grounded
            `.trim(),
          },
          {
            role: "user",
            content: `
Sankalpa:
${sankalpa}

Thought Karma:
${thought}

Speech Karma:
${speech}

Action Karma:
${action}

Provide a short reflection (3–4 sentences max):
- Acknowledge where alignment is visible
- Gently note where friction may exist
- End with a steadying perspective
            `.trim(),
          },
        ],
        temperature: 0.5,
      }),
    }
  );

  const json = await response.json();
  const reflection = json.choices?.[0]?.message?.content?.trim() ?? "";

  return NextResponse.json({
    reflection:
      reflection ||
      "This Sankalpa is clear, and some elements of your karma appear aligned with it. Noticing small areas of tension without judgment is itself a form of alignment. Clarity grows through observation, not force.",
  });
}
