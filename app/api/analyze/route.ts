// app/api/analyze/route.ts
import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@supabase/supabase-js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY ?? "" });

const supabaseService = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""
);

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

type AnalyzeRequest = {
  title?: string;
  url?: string;
  user_id?: string | null;
  taskType?: string | null;
  timestamp?: string | null;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AnalyzeRequest;
    const title = (body.title ?? "").trim();
    const url = (body.url ?? "").trim();
    const userId = body.user_id ?? null;
    const taskType = body.taskType ?? null;
    const timestamp = body.timestamp ?? new Date().toISOString();

    if (!title || !url) {
      return new NextResponse(JSON.stringify({ ok: false, error: "Missing title or url" }), { status: 400, headers: CORS_HEADERS });
    }

    // Prompt including taskType (optional)
    const prompt = `
You are a productivity assistant. Analyze this web activity and classify it as:
1️⃣ Productive
2️⃣ Neutral
3️⃣ Distracting
Give a short, friendly explanation.

Activity: "${title}"
URL: ${url}
Task Type: ${taskType ?? "Unspecified"}
`;

    let analysis = "⚠️ No response from Groq.";

    if (process.env.GROQ_API_KEY) {
      try {
        const resp = await groq.chat.completions.create({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
        });
        analysis = resp.choices?.[0]?.message?.content?.trim() ?? analysis;
      } catch (gErr) {
        console.error("[API /analyze] Groq error:", gErr);
      }
    }

    if (!analysis || analysis.startsWith("⚠️ No response")) {
      const lower = `${title} ${url}`.toLowerCase();
      if (/(youtube|reddit|twitter|instagram|tiktok)/i.test(lower)) {
        analysis = "Distracting — looks like social or entertainment content.";
      } else if (/(docs|stack|github|wikipedia|medium|arxiv)/i.test(lower)) {
        analysis = "Productive — looks like work or research.";
      } else {
        analysis = "Neutral — no clear productivity classification.";
      }
    }

    // Insert into supabase (user_id nullable)
    const { error } = await supabaseService.from("activities").insert([{
      title,
      url,
      analysis,
      user_id: userId,
      task_type: taskType,
      created_at: timestamp
    }]);

    if (error) {
      console.error("[API /analyze] supabase insert error:", error);
      return new NextResponse(JSON.stringify({ ok: false, error: error.message }), { status: 500, headers: CORS_HEADERS });
    }

    return new NextResponse(JSON.stringify({ ok: true, analysis }), { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    console.error("[API /analyze] unexpected error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return new NextResponse(JSON.stringify({ ok: false, error: message }), { status: 500, headers: CORS_HEADERS });
  }
}


