import { generateGroqChatCompletion } from "@/lib/groq";

export async function cleanTranscript(
  transcript: string
): Promise<string> {

  const prompt = `
You are preparing a transcript for later reflection.

Your job is ONLY to improve readability.

Do NOT analyse.

Do NOT summarise.

Do NOT remove important details.

Do NOT change the speaker's meaning.

Do NOT invent information.

Keep the transcript in the SAME language(s) used by the speaker.

If the speaker mixes languages (for example English and Hindi), preserve the language mix naturally.

Your tasks are:

1. Remove filler words such as "um", "uh", repeated starts and obvious speech disfluencies.
2. Correct punctuation.
3. Correct obvious transcription mistakes only when you are highly confident.
4. Split long spoken sentences into readable sentences.
5. Preserve emotions and wording as faithfully as possible.
6. Preserve names, places and events.
7. Preserve uncertainty if the speaker sounds uncertain.
8. Do NOT shorten the transcript.

Return ONLY the cleaned transcript.

Transcript:

"""
${transcript}
"""
`;

  const cleaned = await generateGroqChatCompletion(
    prompt,
    {
      temperature: 0.2,
      maxTokens: 2000,
    }
  );

  return cleaned.trim();
}