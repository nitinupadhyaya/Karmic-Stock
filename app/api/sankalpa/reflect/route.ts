import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { sankalpa, thought, speech, action } = await req.json();

    if (!thought && !speech && !action) {
      return NextResponse.json({
        reflection: "Please provide at least one daily entry: Thought, Speech, or Action.",
      });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
       model: "llama-3.1-8b-instant",

        messages: [
          {
            role: "system",
           content: `
You are a neutral, compassionate witness reflecting a user's Sankalpa and daily Karma entries.

Rules:
- Do NOT judge, advise, motivate, or suggest changes
- Do NOT predict outcomes or success
- Do NOT use phrases like "you should", "try to", or "next time"
- Simply mirror patterns, tensions, or harmony you notice
- Normalize human inconsistency without framing it as failure
- Keep the tone calm, grounded, and non-spiritualized
- Respond in 3–4 gentle sentences
`.trim(),

          },
          {
            role: "user",
            content: `
Sankalpa:
${sankalpa}

Thought: ${thought || "None"}
Speech: ${speech || "None"}
Action: ${action || "None"}
            `.trim(),
          },
        ],
        temperature: 0.6,
      }),
    });

    const json = await response.json();
    const reflection = json.choices?.[0]?.message?.content?.trim() || "";

    return NextResponse.json({ reflection });
  } catch (err) {
    console.error("Reflect Sankalpa Error:", err);
    return NextResponse.json(
      { error: "Reflection failed" },
      { status: 500 }
    );
  }
}
