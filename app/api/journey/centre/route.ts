// app/api/journey/centre/route.ts
// Two small AI calls for the outward journey: the three powers (from the nine answers), and a tentative reading of the "unlit part".
import { NextResponse } from "next/server";
import { generateGroqChatCompletion } from "@/lib/groq";
import { CRISIS, CRISIS_REPLY, MODEL } from "@/lib/twin";
import { ENCLOSURES } from "@/lib/journey";

export const maxDuration = 60;

const BANNED = "awareness, clarity, authenticity, aligned, essence, journey, growth, resonate, balance, energy, inner, deeper, true self";

const POWERS_SYSTEM = `You are reading nine short reflections from one person. Show them something specific about themselves that they can recognise.
Name three things, in plain everyday language, in the second person:
- what they want (what they keep reaching for or wishing for),
- what they know (what they already see clearly, even if they do not act on it),
- what they do (what they actually do in the moment, the habit others would notice).
Rules:
- Each reading is one or two short sentences. Describe a behaviour or a moment ("When..., you..."), not a trait or a concept.
- Use a few of their OWN words, in quotes if under 8 words.
- Banned words: ${BANNED}.
- Be specific enough that it could not describe most people. If the material is thin for one, say so plainly.
- Use "seems" at most once. No diagnoses, no advice, no praise.
- "evidence": the exact short phrase (under 10 words) copied from their text that you relied on.
Respond with ONLY a JSON object: {"will":{"reading":"","evidence":""},"knowledge":{"reading":"","evidence":""},"action":{"reading":"","evidence":""}}`;

const INSIGHTS_SYSTEM = `You have read one person's nine reflections and what they confirmed or rejected about three readings of them. Now tell them what you notice, so they leave with something they can recognise and use.
Return:
- "pattern": 2 or 3 sentences naming ONE recurring pattern that shows up in at least two different answers. Quote a few of their own words (under 8 words each). Say what it protects and what it seems to cost them.
- "from": the numbers (1 to 9) of the two or three answers the pattern comes from.
- "tension": one sentence about where two things in them pull against each other ("You want..., and you...").
- "experiment": one small action for this week, concrete, under ten minutes, with a trigger ("The next time you notice..., try...").
- "question": one question to carry, not answerable with yes or no.
Rules: plain everyday words, no jargon, no Sanskrit. Banned words: ${BANNED}. Tentative but specific. Never tell them what to feel. Do not diagnose. If they said a reading was NOT QUITE, do not repeat it. Do not flatter.
Respond with ONLY a JSON object: {"pattern":"","from":[],"tension":"","experiment":"","question":""}`;

const VERTEX_SYSTEM = `You are reading nine short reflections from one person. Focus on ONE of three things:
- "will": what they want (what they keep reaching for or wishing for),
- "knowledge": what they already see clearly, even if they do not act on it,
- "action": what they actually do in the moment, the habit others would notice.
Return:
- "reading": one or two short sentences in the second person, in plain everyday language, describing a behaviour or a moment ("When..., you..."). Use a few of their OWN words (quote short phrases only). Specific enough that it could not describe most people.
- "evidence": the exact short phrase (under 10 words) copied from their text that you relied on.
- "question": ONE concrete question (under 25 words) that asks for a real recent moment which would deepen this reading. Not answerable with yes or no.
- "experiment": ONE small action, under ten minutes, with a trigger ("The next time you notice..., try..."). Safe and kind. It must never involve confronting someone, or changing a big life decision.
If earlier points are given, do not repeat their themes. Banned words: ${BANNED}. Use "seems" at most once. No diagnoses, no advice beyond the experiment, no praise.
Respond with ONLY a JSON object: {"reading":"","evidence":"","question":"","experiment":""}`;

const SHADOW_SYSTEM = `A person was asked what they stopped looking at in order to become who they are, and answered with one line.
Offer ONE tentative hypothesis (at most two sentences) about what that line might point to. Start with "Perhaps". Use their own words. Do not diagnose, do not claim to know their unconscious, do not give advice.
Respond with ONLY a JSON object: {"reading":""}`;

function transcript(answers: string[]) {
  return answers.map((a, i) => `Q${i + 1}. ${ENCLOSURES[i].question}\nA: ${a}`).join("\n\n");
}
function parse(raw: string) {
  return JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g, ""));
}
const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const answers: string[] | null =
    Array.isArray(body?.answers) && body.answers.length === 9 && body.answers.every((a: unknown) => typeof a === "string")
      ? body.answers.map((a: string) => a.slice(0, 1500))
      : null;
  if (!answers) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  try {
    if (body.mode === "powers") {
      const raw = await generateGroqChatCompletion(transcript(answers), { model: MODEL, systemPrompt: POWERS_SYSTEM, temperature: 0.4, maxTokens: 2000, jsonMode: true });
      const j = parse(raw);
      const pick = (k: string) => ({ reading: str(j?.[k]?.reading, 400), evidence: str(j?.[k]?.evidence, 160) });
      const powers = { will: pick("will"), knowledge: pick("knowledge"), action: pick("action") };
      if (!powers.will.reading || !powers.knowledge.reading || !powers.action.reading) throw new Error("shape");
      return NextResponse.json({ powers });
    }
    if (body.mode === "shadow") {
      const line = str(body.line, 1000).trim();
      if (!line) return NextResponse.json({ error: "Empty" }, { status: 400 });
      if (CRISIS.test(line)) return NextResponse.json({ crisis: true, text: CRISIS_REPLY });
      const prompt = `What they answered:\n"${line}"\n\nFor context, their nine earlier reflections:\n${transcript(answers)}`;
      const raw = await generateGroqChatCompletion(prompt, { model: MODEL, systemPrompt: SHADOW_SYSTEM, temperature: 0.5, maxTokens: 1200, jsonMode: true });
      const reading = str(parse(raw)?.reading, 500);
      if (!reading) throw new Error("shape");
      return NextResponse.json({ reading });
    }
    if (body.mode === "vertex") {
      const which = body.which;
      if (which !== "will" && which !== "knowledge" && which !== "action") return NextResponse.json({ error: "Invalid request" }, { status: 400 });
      const prev: { key?: string; line?: string; experiment?: string; followup?: { did?: string; note?: string } }[] = Array.isArray(body.previous) ? body.previous.slice(0, 2) : [];
      const prevText = prev.map((p) => `Earlier point (${str(p.key, 20)}): they wrote "${str(p.line, 500)}"; experiment "${str(p.experiment, 300)}"${p.followup ? `; how it went: ${str(p.followup.did, 10)} ${str(p.followup.note, 300)}` : ""}`).join("\n");
      const prompt = `Focus on: ${which}\n\nTheir nine reflections:\n${transcript(answers)}${prevText ? `\n\n${prevText}` : ""}`;
      const raw = await generateGroqChatCompletion(prompt, { model: MODEL, systemPrompt: VERTEX_SYSTEM, temperature: 0.5, maxTokens: 2000, jsonMode: true });
      const j = parse(raw);
      const vertex = { reading: str(j?.reading, 400), evidence: str(j?.evidence, 160), question: str(j?.question, 250), experiment: str(j?.experiment, 400) };
      if (!vertex.reading || !vertex.question || !vertex.experiment) throw new Error("shape");
      return NextResponse.json({ vertex });
    }
    if (body.mode === "insights") {
      const c = body.context ?? {};
      const lines: string[] = [];
      const pw: unknown[] = Array.isArray(c.vertices) ? c.vertices : Array.isArray(c.powers) ? c.powers : [];
      for (const p of pw.slice(0, 3) as { key?: string; reading?: string; agree?: boolean | null; line?: string; experiment?: string; followup?: { did?: string; note?: string } }[]) {
        lines.push(`${str(p?.key, 20)}: ${str(p?.reading, 400)}${p?.agree === false ? " (the person said NOT QUITE)" : p?.agree === true ? " (the person said yes)" : ""}${p?.line ? ` They wrote: "${str(p.line, 500)}".` : ""}${p?.experiment ? ` Experiment: ${str(p.experiment, 300)}.` : ""}${p?.followup ? ` How it went: ${str(p.followup.did, 10)}. ${str(p.followup.note, 300)}` : ""}`);
      }
      const sd: string[] = Array.isArray(c.sides) ? c.sides.map((x: unknown) => (x === "flows" || x === "strained" ? x : "unsure")) : [];
      if (sd.length === 3) lines.push(`Sides: want-to-know ${sd[0]}, know-to-do ${sd[1]}, do-to-want ${sd[2]}.`);
      if (c.shadow?.line) lines.push(`What they stopped looking at: "${str(c.shadow.line, 600)}"${c.shadow.agree === false ? " (they said our reading of this was not quite right)" : ""}`);
      const prompt = `Their nine reflections:\n${transcript(answers)}\n\nWhat we found together:\n${lines.join("\n")}`;
      const raw = await generateGroqChatCompletion(prompt, { model: MODEL, systemPrompt: INSIGHTS_SYSTEM, temperature: 0.5, maxTokens: 2500, jsonMode: true });
      const j = parse(raw);
      const insights = {
        pattern: str(j?.pattern, 800), tension: str(j?.tension, 300), experiment: str(j?.experiment, 400), question: str(j?.question, 250),
        from: Array.isArray(j?.from) ? (j.from as unknown[]).filter((n) => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= 9).slice(0, 3) : [],
      };
      if (!insights.pattern || !insights.experiment) throw new Error("shape");
      return NextResponse.json({ insights });
    }
    return NextResponse.json({ error: "Unknown mode" }, { status: 400 });
  } catch (err) {
    console.error("journey/centre failed:", err);
    return NextResponse.json({ error: "Model unavailable" }, { status: 502 });
  }
}