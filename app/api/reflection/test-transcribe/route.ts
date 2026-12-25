import { NextRequest, NextResponse } from "next/server";

import { supabaseServer } from "@/lib/supabase/supabase-server";
import { downloadAudio } from "@/lib/reflection/downloadAudio";
import { transcribeAudio } from "@/lib/reflection/transcribe";
import { classifyTranscript } from "@/lib/reflection/classifyTranscript";

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing sessionId",
        },
        { status: 400 }
      );
    }

    console.log("========== TEST TRANSCRIBE ==========");

    // Load session
    const { data: session, error } = await supabaseServer
      .from("reflection_sessions")
      .select("id, audio_url")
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

    if (!session.audio_url) {
      return NextResponse.json(
        {
          success: false,
          error: "No audio uploaded.",
        },
        { status: 400 }
      );
    }

    console.log("Downloading audio...");

    const audioFile = await downloadAudio(session.audio_url);

    console.log("Transcribing...");

    const transcript = await transcribeAudio(audioFile);

    console.log("Classifying...");

    const classification =
      await classifyTranscript(transcript);

    console.log("Done.");

    return NextResponse.json({
      success: true,
      transcript,
      classification,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        success: false,
        error:
          err instanceof Error
            ? err.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}