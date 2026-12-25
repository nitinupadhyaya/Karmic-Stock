import { browserClient } from "@/lib/supabase/browserClient";

export async function uploadReflection(
  audioBlob: Blob,
  durationSeconds: number
) {
  
  const supabase = browserClient;

console.log("=== uploadReflection started ===");

// Authentication
const {
  data: { user },
  error: authError,
} = await supabase.auth.getUser();

console.log("User:", user);
console.log("Auth error:", authError);

if (authError || !user) {
  throw new Error("User not authenticated.");
}

console.log("Creating reflection session...");

const { data: session, error: sessionError } = await supabase
  .from("reflection_sessions")
  .insert({
    user_id: user.id,
    duration_seconds: durationSeconds,
    status: "recording",
    session_type: "audio",
  })
    .select()
    .single();

console.log("Session created:", session);
console.log("Session error:", sessionError);

if (sessionError) throw sessionError;

console.log("Uploading audio...");

const filePath = `${user.id}/${session.id}.webm`;

const { data: uploadData, error: uploadError } =
  await supabase.storage
    .from("reflection-audio")
    .upload(filePath, audioBlob);

console.log("Upload:", uploadData);
console.log("Upload error:", uploadError);

if (uploadError) throw uploadError;

console.log("Updating database...");

const { error: updateError } =
  await supabase
    .from("reflection_sessions")
    .update({
      audio_url: filePath,
      status: "uploaded",
      completed: false,
    })
    .eq("id", session.id);

console.log("Update error:", updateError);

if (updateError) throw updateError;

console.log("Finished.");

return session.id;
}