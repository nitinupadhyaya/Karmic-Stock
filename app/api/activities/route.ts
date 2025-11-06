import { NextResponse } from "next/server";

type Activity = {
  title: string;
  url: string;
  analysis: string;
  time: string;
};

// use 'let' since we’ll reassign this when clearing logs
let activityLog: Activity[] = [];

export async function GET() {
  return NextResponse.json({ ok: true, activities: activityLog });
}

export async function POST(request: Request) {
  try {
    const { title, url, analysis } = await request.json();
    const entry: Activity = {
      title,
      url,
      analysis,
      time: new Date().toISOString(),
    };
    activityLog.unshift(entry);
    console.log("[API /activities] Added:", entry);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to store activity";
    console.error("[API /activities] Error:", message);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

// ✅ NEW: Clear all activity
export async function DELETE() {
  activityLog = []; // now valid, since we changed const → let
  console.log("[API /activities] Cleared all activity logs");
  return NextResponse.json({ ok: true, message: "Activity log cleared." });
}
