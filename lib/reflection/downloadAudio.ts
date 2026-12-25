// lib/reflection/downloadAudio.ts

import { supabaseServer } from "@/lib/supabase/supabase-server";

export async function downloadAudio(audioPath: string): Promise<File> {
  const { data, error } = await supabaseServer.storage
    .from("reflection-audio")
    .download(audioPath);

  if (error) {
    throw new Error(`Unable to download audio: ${error.message}`);
  }

  const file = new File(
    [data],
    "reflection.webm",
    {
      type: data.type || "audio/webm",
    }
  );

  return file;
}