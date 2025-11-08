import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

type RecommendRequest = {
  verse: string;
  chantCount: number;
  distractionCount: number;
  mood: string | null;
};

type RecommendResponse = {
  insight: string;
  recommendedTrait: string | null;
  reason: string | null;
};

export async function POST(request: Request) {
  try {
    const { verse, chantCount, distractionCount, mood } =
      (await request.json()) as RecommendRequest;

    const prompt = `
You are a compassionate bhakti mentor. 
Given the verse below and user's meditation activity, reflect briefly and suggest what the user should focus on next.

Verse: "${verse}"
Chant Count: ${chantCount}
Distraction Count: ${distractionCount}
Mood: ${mood || "not reported"}

Return a JSON with 3 fields:
{
  "insight": "A short 1-2 sentence reflection encouraging the user.",
  "recommendedTrait": "The next devotional quality to focus on (e.g. focus, surrender, joy, equanimity)",
  "reason": "Why this quality is relevant."
}
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0.7,
      messages: [{ role: "user", content: prompt }],
    });

    const rawText =
      response.choices?.[0]?.message?.content?.trim() ?? "{}";

    let parsed: RecommendResponse;

    try {
      parsed = JSON.parse(rawText);
    } catch {
      // fallback — if Groq returns plain text instead of JSON
      parsed = {
        insight:
          rawText ||
          "Reflect on your progress — even a single chant strengthens your focus.",
        recommendedTrait: "patience",
        reason: "Patience helps balance enthusiasm and endurance in practice.",
      };
    }

    return NextResponse.json(parsed);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown server error";
    console.error("[API /bhakti/recommend] Error:", message);
    return NextResponse.json(
      {
        insight: "Error generating reflection.",
        recommendedTrait: null,
        reason: message,
      },
      { status: 500 }
    );
  }
}

