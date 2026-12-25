// app/api/twin/chat/route.ts
import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";
import { NextResponse } from "next/server";
import { CHAT_SYSTEM, CRISIS, CRISIS_REPLY, MODEL, sanitize } from "@/lib/twin";

export const maxDuration = 30;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const messages = sanitize(body?.messages, true);
  if (!messages) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  if (CRISIS.test(messages[messages.length - 1].content)) {
    return NextResponse.json({ text: CRISIS_REPLY, crisis: true });
  }

  try {
    const { text } = await generateText({
      model: groq(MODEL),
      system: CHAT_SYSTEM,
      messages,
      temperature: 0.7,
      //maxOutputTokens: 220,
    });
    return NextResponse.json({ text });
  } catch (err) {
  console.error("twin/chat failed:", err);
  return NextResponse.json({ error: "Model unavailable" }, { status: 502 });
  }
}