import { generateGroqChatCompletion } from "@/lib/groq";
import { TranscriptClassification } from "./types";

export async function classifyTranscript(
  transcript: string
): Promise<TranscriptClassification> {

  const prompt = `
You are a transcript classifier for The Relationships Lab.

Your ONLY responsibility is to determine whether a transcript should continue through the reflection pipeline.

DO NOT summarize.

DO NOT rewrite.

DO NOT analyze.

DO NOT provide advice.

Return ONLY a valid JSON object.

----------------------------------------
Classification Rules
----------------------------------------

A transcript SHOULD be classified as "reflection" if the speaker is genuinely describing or reflecting on:

- relationships
- conversations
- arguments
- misunderstandings
- emotions
- work interactions
- family
- friendships
- marriage
- communication
- personal experiences

A transcript should NOT be processed if it is primarily:

- song lyrics
- poetry
- microphone testing
- counting
- advertisements
- random speech
- empty
- mostly unintelligible

----------------------------------------
Allowed Categories
----------------------------------------

category MUST be EXACTLY one of:

reflection
music
noise
empty
test
other

Never return null.

Never invent a new category.

----------------------------------------
Confidence
----------------------------------------

confidence MUST be a number between 0.0 and 1.0.

Examples:

0.25

0.80

0.99

Never return null.

----------------------------------------
Output Schema
----------------------------------------

{
  "shouldProcess": true,
  "category": "reflection",
  "confidence": 0.98,
  "reason": "Short explanation."
}

----------------------------------------
Transcript
----------------------------------------

${transcript}
`;

  const response = await generateGroqChatCompletion(
    prompt,
    {
      temperature: 0.1,
      maxTokens: 300,
      jsonMode: true,
    }
  );

  const parsed = JSON.parse(response);

  return {
    shouldProcess:
      typeof parsed.shouldProcess === "boolean"
        ? parsed.shouldProcess
        : false,

    category:
      typeof parsed.category === "string"
        ? parsed.category
        : "other",

    confidence:
      typeof parsed.confidence === "number"
        ? parsed.confidence
        : 0,

    reason:
      typeof parsed.reason === "string"
        ? parsed.reason
        : "Unable to classify transcript.",
  };
}