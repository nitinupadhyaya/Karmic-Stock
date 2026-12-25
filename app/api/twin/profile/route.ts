// app/api/twin/profile/route.ts
import { NextResponse } from "next/server";
import { generateGroqChatCompletion } from "@/lib/groq";
import { MODEL, PROFILE_SYSTEM, TwinProfileSchema, sanitize } from "@/lib/twin";

export const maxDuration = 60;

const FORMAT = `Respond with ONLY a JSON object in exactly this shape:
{"summary": string,
 "faculties": [{"key": "Manas"|"Buddhi"|"Ahamkara"|"Chitta", "headline": string, "insight": string, "evidence": string}],
 "triggers": [string],
 "question": string}
"faculties" must have exactly four items, in the order Manas, Buddhi, Ahamkara, Chitta. "triggers" has at most three items.`;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const messages = sanitize(body?.messages, false);
  if (!messages || messages.filter((m) => m.role === "user").length < 3) {
    return NextResponse.json({ error: "Not enough conversation yet" }, { status: 400 });
  }
  const transcript = messages
    .map((m) => `${m.role === "user" ? "Person" : "Guide"}: ${m.content}`)
    .join("\n");

  try {
    const raw = await generateGroqChatCompletion(transcript, {
      model: MODEL,
      systemPrompt: `${PROFILE_SYSTEM}\n${FORMAT}`,
      temperature: 0.4,
      maxTokens: 2500,
      jsonMode: true,
    });
    const json = JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g, ""));
    const parsed = TwinProfileSchema.safeParse(json);
    if (!parsed.success) {
      console.error("twin/profile shape mismatch:", parsed.error.issues);
      return NextResponse.json({ error: "Bad profile shape" }, { status: 502 });
    }
    return NextResponse.json({ profile: parsed.data });
  } catch (err) {
    console.error("twin/profile failed:", err);
    return NextResponse.json({ error: "Could not build the twin" }, { status: 502 });
  }
}