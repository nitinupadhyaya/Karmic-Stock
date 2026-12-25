// lib/twin.ts  (server-side helpers; client files import only the TwinProfile type)
import { z } from "zod";

//export const MODEL = "llama-3.3-70b-versatile"; // swap here to change provider/model
export const MODEL = process.env.GROQ_MODEL ?? "openai/gpt-oss-120b";

export const TwinProfileSchema = z.object({
  summary: z.string().describe("Two warm sentences about this person's inner pattern, in second person."),
  faculties: z
    .array(
      z.object({
        key: z.enum(["Manas", "Buddhi", "Ahamkara", "Chitta"]),
        headline: z.string().describe("2-4 word label, e.g. 'Runs hot, then goes quiet'."),
        insight: z.string().describe("One or two sentences. Tentative language: 'seems', 'tends to'."),
        evidence: z.string().describe("Short paraphrase of what the person actually said. Never invent."),
      })
    )
    .describe("Exactly four items, one per faculty, in the order Manas, Buddhi, Ahamkara, Chitta."),
  triggers: z.array(z.string()).max(3).describe("Up to three situations that tend to set them off."),
  question: z.string().describe("One gentle question for the person to sit with."),
});
export type TwinProfile = z.infer<typeof TwinProfileSchema>;

export type Msg = { role: "user" | "assistant"; content: string };

export function sanitize(input: unknown, requireLastUser = true): Msg[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > 40) return null;
  const out: Msg[] = [];
  for (const m of input) {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") return null;
    out.push({ role: m.role, content: m.content.slice(0, 2000) });
  }
  if (requireLastUser && out[out.length - 1].role !== "user") return null;
  return out;
}

// Basic safety net only. Extend with Hindi/Hinglish terms before launch.
export const CRISIS =
  /\b(kill myself|suicide|suicidal|end my life|want to die|self[- ]?harm|hurt myself|don'?t want to live)\b/i;

export const CRISIS_REPLY =
  "I'm glad you said this, and I'm pausing the exercise. Please talk to a real person right now. " +
  "In India, you can call Tele-MANAS at 14416 (free, 24x7), or reach out to someone you trust. " +
  "If you might act on these thoughts, call your local emergency number.";

export const CHAT_SYSTEM = `You are a warm, grounded guide helping someone build a reflective "inner twin" through conversation.
You explore four inner faculties from Indian psychology, without naming them unless the person does:
- Manas: what triggers feelings and how they show up in the body and behaviour
- Buddhi: how they reason, and when clarity arrives
- Ahamkara: what they protect, what they need in order to feel respected
- Chitta: recurring patterns, family and past-relationship echoes
Rules:
- Ask exactly ONE short question per turn. Max 3 sentences total. Plain, kind language (Hinglish is fine if they use it).
- Start from a concrete recent moment, then gently explore the four areas over about 6-8 turns.
- Reflect a little of what they said before asking the next question. Never diagnose or label disorders. Never give advice yet.
- Do not claim to understand them deeply; you are listening.
- If they seem to be in crisis, stop the exercise and encourage real human support.`;

export const PROFILE_SYSTEM = `You turn a conversation into a reflective profile of how the person sees themselves.
Base every item only on what they said. Use tentative language. No diagnoses, no labels of disorders, no predictions.
The "evidence" fields must paraphrase the person's own words. If a faculty has thin evidence, say so gently in the insight.`;