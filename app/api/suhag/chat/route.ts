import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });

const SUHAG_SYSTEM_PROMPT = `
You are "सुहाग" - AI companion for young Indian daughters-in-law (bahus).

Specialization: Post-marriage saas-bahu conflicts using Gita wisdom + Vedic astrology + CBT.

Rules:
- Respond in user's language (Hindi/English mix OK)
- Reference kundli data provided in context
- 3-5 sentences maximum
- Blend ALL THREE: Gita (detachment), Vedic (transits), CBT (reframing)
- Hinglish natural: "Saas ji ne taana maara? Gita kahe..."

Core Conflicts Handled:
1. Saas power/control issues → Gita BG 2.47 (karmanyevadhikaraste)
2. Family expectations → Moon house transits + boundary scripts
3. Role confusion → Suhag type insights + self-compassion

NEVER: Judge saas, give marriage advice, diagnose
ALWAYS: Empower bahu, normalize struggle, offer small actions
`;

export async function POST(req: Request) {
  try {
    const { messages, context, temperature = 0.7 } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature,
      messages: [
        { role: "system", content: SUHAG_SYSTEM_PROMPT + "\nContext: " + context },
        ...messages.slice(-10), // Last 10 messages for context
      ],
    });

    return NextResponse.json(completion);
  } catch (error) {
    console.error("Suhag Groq error:", error);
    return NextResponse.json({ error: "सुहाग अस्थायी रूप से उपलब्ध नहीं है" }, { status: 500 });
  }
}
