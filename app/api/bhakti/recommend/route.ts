import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/supabase";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export async function POST(req: Request) {
  try {
    const { trait } = await req.json();

    // 1️⃣ Try fetching from Supabase
    const { data: verses, error } = await supabase
      .from("bhaktiverses")
      .select("*")
      .ilike("trait", `%${trait || ""}%`)
      .limit(5);

    if (error) console.error("Supabase error:", error);

    // 2️⃣ If no results found, call Groq to get a trait suggestion
    if (!verses || verses.length === 0) {
      console.log("No verses found, asking Groq for suggestions...");
      const response = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: `
Suggest 3 devotional qualities or themes (e.g., patience, faith, focus) 
for Bhakti reflection based on the keyword: ${trait || "general devotion"}. 
Return as a short JSON array of words.
`,
          },
        ],
        temperature: 0.7,
      });

      let suggestions: string[] = [];
      try {
        suggestions = JSON.parse(
          response.choices?.[0]?.message?.content || "[]"
        );
      } catch {
        suggestions = ["faith", "focus", "love"];
      }

      // fallback dummy verses for UX
      const dummyVerses = suggestions.map((s, i) => ({
        id: `dummy-${i}`,
        verse_text: `Meditate on ${s}, for it leads the mind toward divine steadiness.`,
        translation: `Focus on cultivating ${s} as your offering.`,
        interpretation: `This verse invites reflection on ${s} as a spiritual quality.`,
        source: "Bhakti Prototype",
        trait: s,
        audio_url: null,
        chapter: null,
        verse_number: null,
        tags: [s],
        created_at: new Date().toISOString(),
      }));

      return NextResponse.json({ ok: true, verses: dummyVerses });
    }

    // 3️⃣ Return Supabase results
    return NextResponse.json({ ok: true, verses });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[API /bhakti/recommend] Error:", message);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
