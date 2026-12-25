import { NextRequest, NextResponse } from "next/server";

import { supabaseServer } from "@/lib/supabase/supabase-server";
import { analyzeReflection } from "@/lib/reflection/analyzeReflection";

export async function POST(req: NextRequest) {
  try {
    //--------------------------------------------------
    // Read request
    //--------------------------------------------------

    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing sessionId.",
        },
        { status: 400 }
      );
    }

    //--------------------------------------------------
    // Load transcript
    //--------------------------------------------------

    const { data: session, error } = await supabaseServer
      .from("reflection_sessions")
      .select("transcript")
      .eq("id", sessionId)
      .single();

    if (error || !session) {
      return NextResponse.json(
        {
          success: false,
          error: "Reflection session not found.",
        },
        { status: 404 }
      );
    }

    if (!session.transcript) {
      return NextResponse.json(
        {
          success: false,
          error: "No transcript found for this session.",
        },
        { status: 400 }
      );
    }

    //--------------------------------------------------
    // Analyze
    //--------------------------------------------------

    const analysis = await analyzeReflection(
      session.transcript
    );

    //--------------------------------------------------
    // Return
    //--------------------------------------------------

    return NextResponse.json({
      success: true,
      transcript: session.transcript,
      analysis,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown error.",
      },
      {
        status: 500,
      }
    );
  }
}