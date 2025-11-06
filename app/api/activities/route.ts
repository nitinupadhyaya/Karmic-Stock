import { NextResponse } from "next/server";

type Activity = {
  title: string;
  url: string;
  analysis: string;
  time: string;
};

let activityLog: Activity[] = []; // simple in-memory store

export async function GET() {
  return NextResponse.json({ activities: activityLog });
}

export async function POST(request: Request) {
  try {
    const { title, url, analysis } = await request.json();
    const activity = { title, url, analysis, time: new Date().toISOString() };
    activityLog.push(activity);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    console.error("[API /activities] Error:", err);
    return NextResponse.json({ ok: false, error: "Failed to add activity." }, { status: 500 });
  }
}

// ✅ NEW: Clear all activity
export async function DELETE() {
  activityLog = [];
  console.log("[API /activities] Cleared all activity logs");
  return NextResponse.json({ ok: true, message: "Activity log cleared." });
}
