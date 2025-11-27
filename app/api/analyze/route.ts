import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY ?? "" });

type AnalyzeRequest = {
  title: string;
  url: string;
};

type AnalyzeResult = {
  ok: boolean;
  analysis?: string;
  error?: string;
};

export async function POST(request: Request): Promise<NextResponse<AnalyzeResult>> {
  console.log("[API /analyze] Incoming request");
  console.log("Groq key present?", !!process.env.GROQ_API_KEY);

  try {
    const body = (await request.json()) as AnalyzeRequest;

    if (!body.title || !body.url) {
      return NextResponse.json(
        { ok: false, error: "Missing title or url" },
        { status: 400 }
      );
    }

    const { title, url } = body;

    const prompt = `
You are a productivity assistant. Analyze this web activity and classify it as:
1️⃣ Productive
2️⃣ Neutral
3️⃣ Distracting
Give a short, friendly explanation.

Activity: "${title}"
URL: ${url}
`;

    const groqResponse = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    const analysis =
      groqResponse.choices?.[0]?.message?.content?.trim() ??
      "⚠️ No response from Groq.";

    // Forward the result to activities API for logging
    const forwardPayload = {
      user_id: "system", // You can replace this with real user ID later
      event_type: "analysis",
      url,
      timestamp: new Date().toISOString(),
      metadata: {
        title,
        analysis,
      },
    };

    const forwardURL = `${process.env.NEXT_PUBLIC_SITE_URL}/api/activities`;

    await fetch(forwardURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(forwardPayload),
    });

    return NextResponse.json({ ok: true, analysis });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown error occurred";
    console.error("[API /analyze] Error:", message);

    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 }
    );
  }
}

