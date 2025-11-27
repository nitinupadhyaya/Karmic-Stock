// app/api/analyze/route.ts
import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@supabase/supabase-js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY ?? "" });

const supabaseService = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""
);

type AnalyzeRequest = { title: string; url: string; user_id?: string };

export async function POST(request: Request) {
  console.log("[API /analyze] Incoming request");
  try {
    const body = (await request.json()) as AnalyzeRequest;
    const title = body.title ?? "";
    const url = body.url ?? "";
    const user_id = body.user_id ?? "anonymous";

    if (!title || !url) {
      return NextResponse.json({ ok: false, error: "Missing title or url" }, { status: 400 });
    }

    // Build prompt
    const prompt = `
You are a productivity assistant. Analyze this web activity and classify it as:
1️⃣ Productive
2️⃣ Neutral
3️⃣ Distracting
Give a short, friendly explanation.

Activity: "${title}"
URL: ${url}
`;

    let analysis = "⚠️ No response from Groq.";

    // Call Groq if key present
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
    } else {
      // Simple fallback classification heuristics (no external call)
      const lower = `${title} ${url}`.toLowerCase();
      if (lower.includes("youtube") || lower.includes("reddit") || lower.includes("twitter") || lower.includes("instagram")) {
        analysis = "Distracting — this looks like social or entertainment content.";
      } else if (lower.includes("docs") || lower.includes("stack") || lower.includes("github") || lower.includes("wikipedia")) {
        analysis = "Productive — looks like work or research.";
      } else {
        analysis = "Neutral — activity doesn't clearly match productive or distracting.";
      }
    }

    // Persist to Supabase activities table
    const { error } = await supabaseService.from("activities").insert([
      {
        user_id,
        event_type: "analysis",
        url,
        title,
        analysis,
        metadata: { source: "analyze_api" },
      },
    ]);

    if (error) {
      console.error("[API /analyze] supabase insert error:", error);
      // continue and return analysis to caller, but note error
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, analysis });
  } catch (err) {
    console.error("[API /analyze] Error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

