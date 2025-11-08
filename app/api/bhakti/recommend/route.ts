import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// 🔮 Utility: detect behavioral patterns
function analyzeBehavior(records: any[]) {
  if (!records.length) return "no activity yet";

  const totalChants = records.filter((r) => r.action === "chant").length;
  const totalDistractions = records.filter((r) => r.action === "distraction").length;
  const moods = records.filter((r) => r.action === "mood");
  const lastMood = moods[moods.length - 1]?.mood;

  const focusRatio =
    totalChants + totalDistractions > 0
      ? totalChants / (totalChants + totalDistractions)
      : 0;

  if (focusRatio > 0.8) return "high focus and steady bhakti practice";
  if (focusRatio < 0.5) return "frequent distractions or restless mind";
  return "balanced engagement with room for deeper stillness";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { verse, chantCount, distractionCount, mood } = body;

    // 🧘 Identify user (from Supabase auth header or anon)
    const authHeader = req.headers.get("Authorization");
    const token = authHeader?.replace("Bearer ", "");
    let userId = null;

    if (token) {
      const { data } = await supabase.auth.getUser(token);
      userId = data?.user?.id || null;
    }

    // 📊 Fetch recent activity if user known
    let patternSummary = "new user";
    if (userId) {
      const { data: recent } = await supabase
        .from("user_verse_activity")
        .select("action, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(30);
      patternSummary = analyzeBehavior(recent || []);
    }

    // 🕉️ Construct system prompt
    const prompt = `
You are BhaktiReflect, a compassionate Sanskrit-informed AI mentor.
Analyze the user's recent practice and suggest how they can improve focus and devotion.

Recent pattern: ${patternSummary}
Chant count: ${chantCount}, Distractions: ${distractionCount}, Mood: ${mood || "not provided"}
Current verse: "${verse}"

Please respond with:
1. A short 2–3 sentence positive reflection.
2. A suggested trait or theme (like surrender, love, detachment, compassion) for their next verse focus.
3. A reason for that recommendation (based on their recent pattern).
Keep the tone devotional and emotionally intelligent.
    `;

    // 🔮 Query Groq
    const completion = await groq.chat.completions.create({
      model: "mixtral-8x7b-32768",
      messages: [
        { role: "system", content: "You are a compassionate Bhakti mentor." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 250,
    });

    const response = completion.choices[0]?.message?.content || "🪷 May your practice deepen in silence.";

    // 🪷 Optional: parse into structure (can enhance later)
    return NextResponse.json({
      insight: response,
      recommendedTrait: response.match(/Trait:\s*(\w+)/i)?.[1] || null,
      reason:
        response.match(/Reason:\s*(.*)$/i)?.[1] ||
        "Continue your journey with mindfulness and love.",
    });
  } catch (err) {
    console.error("Error in bhakti recommend route:", err);
    return NextResponse.json(
      { error: "Failed to generate reflection" },
      { status: 500 }
    );
  }
}

