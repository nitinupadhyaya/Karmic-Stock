import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

export async function POST(request: Request) {
  const { verse, chantCount, distractionCount } = await request.json();

  const prompt = `
You are a compassionate bhakti mentor. Reflect on this user’s progress with gentle positivity.
They have chanted ${chantCount} times and noted ${distractionCount} distractions while meditating on this verse:
"${verse}"

Give a warm, spiritual reflection that encourages growth, presence, and devotion. Use 2–3 sentences max.
`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
    });

    const reflection =
      response.choices?.[0]?.message?.content?.trim() ||
      "🪶 Stay present — your effort itself is devotion.";

    return NextResponse.json({ reflection });
  } catch (err) {
    console.error("Reflection error:", err);
    return NextResponse.json(
      { reflection: "🙏 Take this moment to simply breathe and feel gratitude." },
      { status: 200 }
    );
  }
}
