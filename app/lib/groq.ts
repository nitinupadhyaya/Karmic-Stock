// lib/groq.ts
interface GroqChatOptions {
  model?: string;
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
  reasoningEffort?: "low" | "medium" | "high";
}

export async function generateGroqChatCompletion(
  prompt: string,
  options: GroqChatOptions = {}
): Promise<string> {
  const {
    model = process.env.GROQ_MODEL ?? "openai/gpt-oss-120b",
    systemPrompt = "You are a calm, emotionally intelligent reflection assistant.",
    temperature = 0.3,
    maxTokens = 2000, // reasoning models spend part of this on thinking
    jsonMode = false,
    reasoningEffort = "low",
  } = options;

  const body: Record<string, unknown> = {
    model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: prompt },
    ],
    temperature,
    max_completion_tokens: maxTokens,
  };

  if (model.startsWith("openai/gpt-oss")) {
    body.reasoning_effort = reasoningEffort;
  }

  // Ask the model to return valid JSON when required.
  if (jsonMode) {
    body.response_format = { type: "json_object" };
  }

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Groq Chat Error (${response.status}): ${error}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("Groq returned an empty response.");
  }

  return content.trim();
}