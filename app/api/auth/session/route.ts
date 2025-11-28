// app/api/auth/session/route.ts
import { NextResponse } from "next/server";
import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function GET() {
  const supabase = createRouteHandlerClient({ cookies });

  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    console.error("session error", error);
    return NextResponse.json({ user: null, session: null });
  }

  return NextResponse.json({
    user: session?.user ?? null,
    session: session ?? null
  });
}
