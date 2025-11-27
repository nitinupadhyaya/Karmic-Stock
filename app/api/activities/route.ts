// app/api/activities/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAnon = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""
);

const supabaseService = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""
);

export async function GET() {
  try {
    const { data, error } = await supabaseAnon
      .from("activities")
      .select("id, user_id, event_type, url, title, analysis, metadata, created_at")
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) {
      console.error("[GET /activities] supabase error:", error);
      return NextResponse.json({ ok: false, activities: [] }, { status: 500 });
    }

    return NextResponse.json({ ok: true, activities: data ?? [] });
  } catch (err) {
    console.error("[GET /activities] Unexpected error:", err);
    return NextResponse.json({ ok: false, activities: [] }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // allow clients to POST arbitrary events (extension previously forward into this)
    const row = {
      user_id: body.user_id ?? "anonymous",
      event_type: body.event_type ?? "manual",
      url: body.url ?? null,
      title: body.title ?? null,
      analysis: body.analysis ?? null,
      metadata: body.metadata ?? {},
    };

    const { error } = await supabaseService.from("activities").insert([row]);
    if (error) {
      console.error("[POST /activities] supabase insert error:", error);
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[POST /activities] Error:", err);
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}

export async function DELETE() {
  try {
    // caution: this deletes all activities (use for dev/testing only)
    const { error } = await supabaseService.from("activities").delete().neq("id", 0);
    if (error) {
      console.error("[DELETE /activities] supabase error:", error);
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /activities] Unexpected:", err);
    return NextResponse.json({ ok: false, error: "Failed to delete" }, { status: 500 });
  }
}

