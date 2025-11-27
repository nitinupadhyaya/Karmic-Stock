import { NextResponse } from "next/server";

/**
 * Types for incoming activity events
 * These are the canonical event types our system can handle.
 */
export type ActivityEvent = {
  user_id: string;          // "system" for now
  event_type: "analysis" | "pomodoro_start" | "pomodoro_end" | "manual_log";
  url: string;
  timestamp: string;        // ISO
  metadata: {
    title?: string;
    analysis?: string;
    duration?: number;
    [key: string]: unknown; // allow future fields safely
  };
};

/**
 * Types for what we store in memory.
 * This supports BOTH:
 *  - The new event-based model
 *  - Your old dashboard format (title, url, analysis, time)
 */
export type StoredActivity = {
  url: string;
  event_type: string;
  timestamp: string;
  title?: string;
  analysis?: string;
  metadata: Record<string, unknown>;
};

// In-memory log
let activityLog: StoredActivity[] = [];

/**
 * GET → return all activity
 */
export async function GET() {
  return NextResponse.json({
    ok: true,
    activities: activityLog,
  });
}

/**
 * POST → store activity event
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ActivityEvent;

    // Basic validation
    if (!body.url || !body.timestamp || !body.event_type) {
      return NextResponse.json(
        { ok: false, error: "Missing url, event_type, or timestamp" },
        { status: 400 }
      );
    }

    // Convert incoming ActivityEvent into StoredActivity
    const entry: StoredActivity = {
      url: body.url,
      event_type: body.event_type,
      timestamp: body.timestamp,
      title: body.metadata.title,
      analysis: body.metadata.analysis,
      metadata: body.metadata,
    };

    activityLog.unshift(entry);

    console.log("[API /activities] Added:", entry);

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[API /activities] Error:", message);

    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 }
    );
  }
}

/**
 * DELETE → clear all activity
 */
export async function DELETE() {
  activityLog = [];
  console.log("[API /activities] Cleared all activity logs");

  return NextResponse.json({
    ok: true,
    message: "Activity log cleared.",
  });
}

