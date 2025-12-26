import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { vision } = await req.json();

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "mixtral-8x7b-32768",
        messages: [
          {
            role: "system",
            content: `
You help users refine a Sankalpa.

A Sankalpa:
- Is an inner commitment, not a desired result
- MUST explicitly reflect the user's stated vision
- Focuses on HOW the person commits to act, think, or show up
- Does NOT promise outcomes or external results

RULES:
- Use words or themes from the user's vision
- Make it specific to their context (e.g., business, relationships, health)
- Return exactly ONE sentence
- Start with "I commit to..."

Bad example:
"I commit to acting with clarity and responsibility."

Good example:
Vision: "I want to build a business."
Sankalpa: "I commit to showing up daily with discipline, learning, and ethical effort as I build my business."

Do not explain. Only return the Sankalpa sentence.
            `.trim(),
          },
          {
            role: "user",
            content: `User vision: ${vision}`,
          },
        ],
        temperature: 0.4,
      }),
    }
  );

  const json = await response.json();
  const sankalpa = json.choices?.[0]?.message?.content ?? "";

  return NextResponse.json({ sankalpa });
}
