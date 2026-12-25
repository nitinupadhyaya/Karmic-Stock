import { supabaseServer } from "@/lib/supabase/supabase-server";

import { downloadAudio } from "./downloadAudio";
import { transcribeAudio } from "./transcribe";
import { classifyTranscript } from "./classifyTranscript";
import { cleanTranscript } from "./cleanTranscript";
import { saveTranscript } from "./saveTranscript";
import { TranscriptClassification } from "./types";

export interface ProcessReflectionResult {
  transcript: string;
  classification: TranscriptClassification;
  cleanedTranscript: string | null;
}

export async function processReflection(
  sessionId: string
): Promise<ProcessReflectionResult> {

  //--------------------------------------------------
  // Load session
  //--------------------------------------------------

  const { data: session, error } = await supabaseServer
    .from("reflection_sessions")
    .select("id, audio_url")
    .eq("id", sessionId)
    .single();

  if (error || !session) {
    throw new Error("Reflection session not found.");
  }

  if (!session.audio_url) {
    throw new Error("Reflection session has no audio.");
  }

  //--------------------------------------------------
  // Status: Transcribing
  //--------------------------------------------------

  await supabaseServer
    .from("reflection_sessions")
    .update({
      status: "transcribing",
      updated_at: new Date().toISOString(),
    })
    .eq("id", sessionId);

  //--------------------------------------------------
  // Download audio
  //--------------------------------------------------

  const audioFile = await downloadAudio(
    session.audio_url
  );

  //--------------------------------------------------
  // Transcribe
  //--------------------------------------------------

  const transcript = await transcribeAudio(audioFile);

  //--------------------------------------------------
  // Save raw transcript
  //--------------------------------------------------

  await saveTranscript(sessionId, transcript);

  //--------------------------------------------------
  // Status: Classifying
  //--------------------------------------------------

  await supabaseServer
    .from("reflection_sessions")
    .update({
      status: "classifying",
      updated_at: new Date().toISOString(),
    })
    .eq("id", sessionId);

  //--------------------------------------------------
  // Classify transcript
  //--------------------------------------------------

  const classification =
    await classifyTranscript(transcript);

  //--------------------------------------------------
  // Stop here if this is not a reflection
  //--------------------------------------------------

  if (!classification.shouldProcess) {

    await supabaseServer
      .from("reflection_sessions")
      .update({
        status: "completed",
        completed: true,
        updated_at: new Date().toISOString(),
      })
      .eq("id", sessionId);

    return {
      transcript,
      classification,
      cleanedTranscript: null,
    };
  }

  //--------------------------------------------------
  // Status: Cleaning transcript
  //--------------------------------------------------

  await supabaseServer
    .from("reflection_sessions")
    .update({
      status: "cleaning",
      updated_at: new Date().toISOString(),
    })
    .eq("id", sessionId);

  //--------------------------------------------------
  // Clean transcript
  //--------------------------------------------------

  const cleanedTranscript =
    await cleanTranscript(transcript);

  //--------------------------------------------------
  // Return result
  //--------------------------------------------------

  return {
    transcript,
    classification,
    cleanedTranscript,
  };
}