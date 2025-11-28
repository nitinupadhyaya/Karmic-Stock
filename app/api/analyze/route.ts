import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@supabase/supabase-js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY ?? "" });

const supabaseService = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""
);

type AnalyzeRequest = {
  title?: string;
  url?: string;
  taskType?: string;
  timestamp?: string;
};

export async function POST(request: Request) {
  console.log("[API /analyze] Incoming request");
  try {
    const body = (await request.json()) as AnalyzeRequest;
    const title = (body.title ?? "").trim();
    const url = (body.url ?? "").trim();
    const taskType = body.taskType ?? "Unspecified";
    const timestamp = body.timestamp ?? new Date().toISOString();

    if (!title || !url) {
      console.warn("[API /analyze] Missing title or url", { title, url });
      return NextResponse.json({ ok: false, error: "Missing title or url" }, { status: 400 });
    }

    // classification prompt
    const prompt = `
You are a productivity assistant. Analyze this web activity and classify it as:
1️⃣ Productive
2️⃣ Neutral
3️⃣ Distracting
Give a short, friendly explanation.

Activity: "${title}"
URL: ${url}
Task Type: ${taskType}
`;

    let analysis = "⚠️ No response from Groq.";

    // call Groq if available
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

    // fallback heuristic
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

    // store into Supabase
    const insertRow = {
      title,
      url,
      analysis,
      task_type: taskType,
      timestamp,
    };

    const { error } = await supabaseService.from("activities").insert([insertRow]);
    if (error) {
      console.error("[API /analyze] supabase insert error:", error);
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    console.log("[API /analyze] stored activity:", { title, url, taskType });
    return NextResponse.json({ ok: true, analysis });
  } catch (err) {
    console.error("[API /analyze] unexpected error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}


