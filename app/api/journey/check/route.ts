// app/api/journey/check/route.ts  (safety check on each answer before it is saved)
import { NextResponse } from "next/server";
import { CRISIS, CRISIS_REPLY } from "@/lib/twin";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.slice(0, 4000) : "";
  const crisis = CRISIS.test(text);
  return NextResponse.json({ crisis, text: crisis ? CRISIS_REPLY : "" });
}