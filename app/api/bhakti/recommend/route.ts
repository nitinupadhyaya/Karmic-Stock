import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { supabase } from "@/lib/supabaseClient";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export async function POST(request: Request) {
  try {
    // Optional query from client (if user typed something)
    const { query } = await request.json().catch(() => ({ query: "" }));

    // 🪷 Get current user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // 🪶 Fetch user's last few actions to personalize
    let recentActions: string[] = [];
    if (user) {
      const { data: actions, error } = await supabase
        .from("user_verse_activity")
        .select("action, verse_id")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5);

      if (!error && actions?.length) {
        recentActions = actions.map((a) => `${a.action} (verse_id: ${a.verse_id})`);
      }
    }

    // 🧘🏽‍♂️ Build contextual prompt for Groq
    const prompt = `
You are an AI assistant guiding users in a Bhakti (devotional reflection) practice.

The user is exploring spiritual growth through repetition, focus, and reflection.

Recent actions: ${recentActions.length ? recentActions.join(", ") : "none recorded."}
Current query or mood: "${query || "none"}"

Suggest 3 to 5 Bhakti traits or themes that would help the user progress in emotional balance, self-awareness, and surrender. 
Prefer simple, relatable Sanskrit-English traits (like 'Shraddha – Faith', 'Dhairya – Patience', 'Prema – Love').

Respond *only* as a clean JSON array of trait strings, for example:
["Shraddha – Faith", "Dhairya – Patience", "Prema – Love"]
`;

    // 🧩 Call Groq
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    const content =
      response.choices?.[0]?.message?.content?.trim() || "[]";

    // Attempt to safely parse the JSON list
    let recommendations: string[] = [];
    try {
      recommendations = JSON.parse(content);
    } catch {
      // fallback: simple split by commas
      recommendations = content
        .replace(/[\[\]]/g, "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }

    return NextResponse.json({ ok: true, recommendations });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Unknown error occurred";
    console.error("[API /bhakti/recommend] Error:", message);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
