import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export async function POST(request: Request) {
  console.log("[API /analyze] Incoming request");
  console.log("Groq key present?", !!process.env.GROQ_API_KEY);

  try {
    const { title, url } = await request.json();

    const prompt = `
You are a productivity assistant. Analyze this web activity and classify it as:
1️⃣ Productive
2️⃣ Neutral
3️⃣ Distracting
Give a short, friendly explanation.

Activity: "${title}"  
URL: ${url}
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    const analysis =
      response.choices?.[0]?.message?.content?.trim() ||
      "⚠️ No response from Groq.";

    // Optional: forward to /api/activities for logging
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/activities`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, url, analysis }),
    });

    return NextResponse.json({ ok: true, analysis });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Unknown error occurred";
    console.error("[API /analyze] Error:", message);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
