// app/api/activities/route.ts
import { NextResponse } from "next/server";

let activityLog: any[] = []; // temporary in-memory log

export async function GET() {
  return NextResponse.json({ ok: true, activities: activityLog });
}

export async function POST(request: Request) {
  try {
    const { title, url, analysis } = await request.json();
    const entry = { title, url, analysis, time: new Date().toISOString() };
    activityLog.unshift(entry); // newest first
    console.log("[API /activities] Added:", entry);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[API /activities] Error:", err);
    return NextResponse.json({ ok: false, error: "Failed to store activity" });
  }
}
