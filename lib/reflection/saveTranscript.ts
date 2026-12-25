import { supabaseServer } from "@/lib/supabase/supabase-server";

export async function saveTranscript(
  sessionId: string,
  transcript: string
): Promise<void> {

  const { error } = await supabaseServer
    .from("reflection_sessions")
    .update({
      transcript,
      updated_at: new Date().toISOString(),
    })
    .eq("id", sessionId);

  if (error) {
    throw new Error(
      `Unable to save transcript: ${error.message}`
    );
  }
}