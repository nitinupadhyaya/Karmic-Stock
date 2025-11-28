// app/api/analyze/route.ts
import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@supabase/supabase-js";

// Initialize Groq
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY ?? "" });

// Supabase service client with service role key
const supabaseService = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""
);

// Common CORS headers
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*", // allow all origins
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// Optional TypeScript type
type AnalyzeRequest = { title?: string; url?: string };

// Handle preflight request
export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

// Handle actual POST request
export async function POST(request: Request) {
  try {
    console.log("[API /analyze] Incoming request");

    const body = (await request.json()) as AnalyzeRequest;
    const title = (body.title ?? "").trim();
    const url = (body.url ?? "").trim();

    if (!title || !url) {
      console.warn("[API /analyze] Missing title or url", { title, url });
      return new NextResponse(
        JSON.stringify({ ok: false, error: "Missing title or url" }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    // Classification prompt for Groq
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

    // Call Groq if available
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

    // Fallback heuristic if Groq fails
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

    // Persist into Supabase
    const insertRow = { title, url, analysis };
    const { error } = await supabaseService.from("activities").insert([insertRow]);

    if (error) {
      console.error("[API /analyze] supabase insert error:", error);
      return new NextResponse(
        JSON.stringify({ ok: false, error: error.message }),
        { status: 500, headers: CORS_HEADERS }
      );
    }

    console.log("[API /analyze] stored activity:", { title, url });

    return new NextResponse(JSON.stringify({ ok: true, analysis }), {
      status: 200,
      headers: CORS_HEADERS,
    });
  } catch (err) {
    console.error("[API /analyze] unexpected error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return new NextResponse(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: CORS_HEADERS,
    });
  }
}

