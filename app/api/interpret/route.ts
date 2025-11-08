// app/api/interpret/route.ts
import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export async function POST(request: Request) {
  console.log("[API /interpret] Incoming request");

  try {
    const { verseText, userIntent } = await request.json();

    const prompt = `
You are an empathetic guide trained in Bhakti philosophy.
The user is reflecting on this verse:

"${verseText}"

The user’s current intention is: "${userIntent}"

Please provide a compassionate and insightful interpretation, blending:
- Bhakti philosophy (devotion, surrender, self-realization)
- Emotional intelligence
- Practical reflection or journaling advice

Format your reply as:
🌿 *Insight*: [1–2 line reflection]
💭 *How to apply*: [1–2 lines of practical integration]
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
    });

    const reflection =
      response.choices?.[0]?.message?.content?.trim() ||
      "🙏 No insight available right now.";

    return NextResponse.json({ ok: true, reflection });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Unknown error occurred";
    console.error("[API /interpret] Error:", message);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
