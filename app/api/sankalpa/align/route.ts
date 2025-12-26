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
You help users gently align daily Karma with their Sankalpa.

Rules:
- Do NOT judge.
- Do NOT predict outcomes.
- Do NOT overwhelm.
- Offer only small, realistic shifts.
- Keep suggestions compassionate and practical.

Output format:
Thought:
Speech:
Action:
            `.trim(),
          },
          {
            role: "user",
            content: `
Sankalpa:
${sankalpa}

Thought patterns:
${thought}

Speech patterns:
${speech}

Action patterns:
${action}
            `.trim(),
          },
        ],
        temperature: 0.5,
      }),
    }
  );

  const json = await response.json();
  const alignment = json.choices?.[0]?.message?.content ?? "";

  return NextResponse.json({ alignment });
}
