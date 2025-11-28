import { NextResponse } from "next/server";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

/**
 * Secure, user-scoped activities API
 * GET   – fetch activities for logged-in user
 * POST  – insert activity for logged-in user
 * DELETE – delete only this user's activities
 */

export async function GET() {
  const supabase = createRouteHandlerClient({ cookies });

  // Get auth user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Unauthenticated" },
      { status: 401 }
    );
  }

  try {
    const { data, error } = await supabase
      .from("activities")
      .select("id, title, url, analysis, task_type, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) throw error;

    return NextResponse.json({ ok: true, activities: data ?? [] });
  } catch (err) {
    console.error("[GET /activities] error:", err);
    return NextResponse.json({ ok: false, activities: [] }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const supabase = createRouteHandlerClient({ cookies });

  // Get auth user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Unauthenticated" },
      { status: 401 }
    );
  }

  try {
    const { title, url, analysis, task_type } = await req.json();

    if (!title && !url) {
      return NextResponse.json(
        { ok: false, error: "Missing title or url" },
        { status: 400 }
      );
    }

    const row = {
      user_id: user.id,
      title: title ?? null,
      url: url ?? null,
      analysis: analysis ?? null,
      task_type: task_type ?? null,
    };

    const { error } = await supabase.from("activities").insert(row);
    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[POST /activities] Error:", err);
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}

export async function DELETE() {
  const supabase = createRouteHandlerClient({ cookies });

  // Get auth user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Unauthenticated" },
      { status: 401 }
    );
  }

  try {
    const { error } = await supabase
      .from("activities")
      .delete()
      .eq("user_id", user.id);

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[DELETE /activities] Unexpected:", err);
    return NextResponse.json({ ok: false, error: "Failed to delete" }, { status: 500 });
  }
}

