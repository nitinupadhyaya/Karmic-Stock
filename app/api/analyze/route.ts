// app/api/analyze/route.ts
import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@supabase/supabase-js";

// --- Groq setup ---
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY || "" });

// --- Supabase clients ---
const supabaseAnon = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

const supabaseService = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

// --- CORS ---
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

// -------------------------------------------
// 🚀 SECURE AUTH: Extract & verify JWT token
// -------------------------------------------
async function getUserIdFromAuth(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;

  const token = authHeader.replace("Bearer ", "").trim();
  if (!token) return null;

  const { data, error } = await supabaseAnon.auth.getUser(token);
  if (error || !data.user) {
    console.error("[/analyze] Auth error:", error);
    return null;
  }

  return data.user.id;
}

// -------------------------------------------
// 🚀 POST Handler
// -------------------------------------------
export async function POST(request: Request) {
  try {
    // 1. Validate token → extract userId
    const userId = await getUserIdFromAuth(request);
    if (!userId) {
      return new NextResponse(
        JSON.stringify({ ok: false, error: "Unauthorized" }),
        { status: 401, headers: CORS_HEADERS }
      );
    }

    // 2. Parse request body
    const body = await request.json();
    const title = (body.title ?? "").trim();
    const url = (body.url ?? "").trim();
    const taskType = body.taskType ?? "Unspecified";
    const timestamp = body.timestamp ?? new Date().toISOString();

    if (!title || !url) {
      return new NextResponse(
        JSON.stringify({ ok: false, error: "Missing title or url" }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    // 3. Groq classification prompt
    const prompt = `
You are a productivity assistant. Classify this activity as:
1. Productive  
2. Neutral  
3. Distracting  
And give a short, friendly explanation.

Activity Title: "${title}"
URL: ${url}
Task Type: ${taskType}
`;

    let analysis = "⚠️ No model response.";

    if (process.env.GROQ_API_KEY) {
      try {
        const resp = await groq.chat.completions.create({
          model: "llama-3.1-8b-instant",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.5,
        });
        analysis =
          resp.choices?.[0]?.message?.content?.trim() || analysis;
      } catch (e) {
        console.error("[/analyze] Groq error:", e);
      }
    }

    // 4. Fallback heuristic analysis (if Groq fails)
    if (!analysis || analysis.startsWith("⚠️")) {
      const lower = `${title} ${url}`.toLowerCase();
      if (/(youtube|reddit|twitter|instagram|tiktok)/i.test(lower)) {
        analysis = "Distracting — looks like social or entertainment content.";
      } else if (/(docs|stack|github|wikipedia|medium|arxiv)/i.test(lower)) {
        analysis = "Productive — looks like work or research.";
      } else {
        analysis = "Neutral — no clear productivity classification.";
      }
    }

    // 5. Insert into Supabase (SECURE: uses userId from JWT)
    const { error } = await supabaseService.from("activities").insert([
      {
        title,
        url,
        analysis,
        user_id: userId,
        task_type: taskType,
        created_at: timestamp,
      },
    ]);

    if (error) {
      console.error("[/analyze] Insert error:", error);
      return new NextResponse(
        JSON.stringify({ ok: false, error: error.message }),
        { status: 500, headers: CORS_HEADERS }
      );
    }

    return new NextResponse(
      JSON.stringify({ ok: true, analysis }),
      { status: 200, headers: CORS_HEADERS }
    );

  } catch (err: any) {
    console.error("[/analyze] Unexpected error:", err);
    return new NextResponse(
      JSON.stringify({ ok: false, error: err.message || "Unknown error" }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}



