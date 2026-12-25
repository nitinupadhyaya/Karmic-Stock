interface GroqTranscriptionResponse {
  text: string;
}

export async function transcribeAudio(
  audio: File
): Promise<string> {
  console.log("🎤 Starting transcription...");
  console.log(`📄 File: ${audio.name}`);
  console.log(`📦 Size: ${audio.size} bytes`);
  console.log(`🎵 Type: ${audio.type}`);

  const formData = new FormData();

  formData.append("file", audio);

  formData.append(
    "model",
    "whisper-large-v3-turbo"
  );

  formData.append(
    "response_format",
    "json"
  );

  const response = await fetch(
    "https://api.groq.com/openai/v1/audio/transcriptions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const errorText = await response.text();

    console.error("❌ Groq Whisper Error");
    console.error(errorText);

    throw new Error(
      `Groq transcription failed (${response.status}): ${errorText}`
    );
  }

  const result: GroqTranscriptionResponse =
    await response.json();

  if (!result.text) {
    throw new Error(
      "Groq returned an empty transcript."
    );
  }

  console.log("✅ Transcription complete.");
  console.log(
    `📝 Transcript length: ${result.text.length} characters`
  );

  return result.text.trim();
}