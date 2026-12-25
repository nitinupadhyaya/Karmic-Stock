// components/CentreJourney.tsx
// The outward act, one point of the first triangle per sitting.
// First visit: rest, the choice of where to look, choose where to begin and which way round, then the first point.
// Return visits: how did your experiment go, then the next point. When all three are lit: the sides, the unlit part,
// what I notice, and the Fourth.
"use client";
import { useEffect, useId, useRef, useState } from "react";
import { YANTRA as Y } from "@/lib/yantraGeometry";
import { VKEYS, orderFrom, type Centre, type Followup, type Insights, type Side, type VKey, type VertexRecord } from "@/lib/center";

export type Power = { reading: string; evidence: string; agree: boolean | null; line: string; experiment: string; followup?: Followup };
export type CentreResult = {
  will: Power; knowledge: Power; action: Power;
  sides: Side[];
  shadow: { line: string; reading: string; agree: boolean | null } | null;
  insights: Insights | null;
};
type Vdata = { reading: string; evidence: string; question: string; experiment: string };
type Step = "rest" | "look" | "way" | "wait" | "callback" | "reading" | "ask" | "try" | "close" | "sides" | "unlit" | "notice" | "fourth";

const FULL = [-10.2, -10.2, 20.4, 20.4];
const NEAR = [-3.2, -2.62, 6.4, 6.4];
const BINDU: [number, number] = [0, 0.05];
const V: [number, number][] = [[-1.379, -0.341], [1.379, -0.341], [0, 1.51]];
const SIDES: [number, number][] = [[0, 1], [1, 2], [2, 0]];
const LEN = [2.758, 2.308, 2.308];
const INK = "#2A2640";
const POW = [
  { key: "will", plain: "What you want", name: "Will", sa: "Iccha", color: "#D85A30", lx: -1.55, ly: -0.5, anchor: "end" },
  { key: "knowledge", plain: "What you know", name: "Knowledge", sa: "Jnana", color: "#378ADD", lx: 1.55, ly: -0.5, anchor: "start" },
  { key: "action", plain: "What you do", name: "Action", sa: "Kriya", color: "#BA7517", lx: 0, ly: 1.86, anchor: "middle" },
] as const;
const SIDE_Q = ["Do you know what you really want?", "Do you do what you know?", "Does what you do serve what you want?"];
const HINTS = ["What do others see in me that I do not?", "What irritates me in other people?", "What do I almost say, and do not?"];

const btn =
  "rounded-full bg-[#2A2640] px-7 py-3 font-medium text-[#FBF8F4] transition-colors hover:bg-[#3D3860] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6F5FC4]";
const ghostBtn = "rounded-full border border-[#CFC7E6] px-6 py-3 text-[#4A4570] hover:border-[#B9A4EA]";
const chip = "rounded-full border border-[#CFC7E6] px-3 py-1 text-sm text-[#4A4570] hover:border-[#B9A4EA]";
const chipOn = "rounded-full border border-[#6F5FC4] bg-[#E9E4F7] px-3 py-1 text-sm text-[#2A2640]";
const area = "mt-3 w-full resize-none rounded-2xl border border-[#CFC7E6] bg-white px-4 py-3 outline-none focus:border-[#8A7BD9]";

function useTween(key: string, ms: number) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = reduce ? 1 : Math.min(1, (t - t0) / ms);
      setV(k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    setV(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, ms]);
  return v;
}

const addDays = (n: number) => new Date(Date.now() + n * 86400000);
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

function downloadIcs(due: Date) {
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const url = `${window.location.origin}/journey`;
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//The Relationships Lab//EN", "BEGIN:VEVENT",
    `UID:${due.getTime()}@therelationshipslab`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(due)}`, `DTEND:${f(new Date(due.getTime() + 15 * 60000))}`,
    "SUMMARY:Return to your yantra", `DESCRIPTION:Your next point is open. ${url}`, `URL:${url}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "return-to-your-yantra.ics";
  a.click();
}

type Props = {
  answers: string[];
  centre: Centre | null;
  onSave: (c: Centre) => void;
  onDone: (r: CentreResult) => void;
  onExit: () => void;
  finishing?: boolean;
  error?: string;
};

export default function CentreJourney({ answers, centre: c, onSave, onDone, onExit, finishing = false, error = "" }: Props) {
  const mid = useId().replace(/:/g, "");
  const nDone = c ? c.order.filter((k) => c.vertices[k]).length : 0;
  const nextKey: VKey | null = c && nDone < 3 ? c.order[nDone] : null;
  const prevKey: VKey | null = c && nDone > 0 ? c.order[nDone - 1] : null;
  const prevRec: VertexRecord | undefined = c && prevKey ? c.vertices[prevKey] : undefined;

  const initial = (): Step => {
    if (!c) return "rest";
    if (nDone === 3) return "sides";
    if (prevRec && !prevRec.followup) return new Date(prevRec.dueAt).getTime() > Date.now() ? "wait" : "callback";
    return "reading";
  };
  const [step, setStep] = useState<Step>(initial);
  const [vb, setVb] = useState<number[]>(initial() === "rest" ? FULL : NEAR);
  const vbRef = useRef<number[]>(initial() === "rest" ? FULL : NEAR);

  // way
  const [start, setStart] = useState<VKey | null>(null);
  const [clockwise, setClockwise] = useState(true);
  // vertex sitting
  const [vdata, setVdata] = useState<Vdata | null>(null);
  const [loadingV, setLoadingV] = useState(false);
  const [errV, setErrV] = useState(false);
  const [agreeV, setAgreeV] = useState<boolean | null>(null);
  const [line, setLine] = useState("");
  const [exp, setExp] = useState("");
  const [days, setDays] = useState(3);
  const [did, setDid] = useState<Followup["did"] | null>(null);
  const [fnote, setFnote] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [justKey, setJustKey] = useState<VKey | null>(null);
  // completion phase
  const [sides, setSides] = useState<Side[]>([null, null, null]);
  const [draft, setDraft] = useState("");
  const [hint, setHint] = useState("");
  const [shadow, setShadow] = useState<CentreResult["shadow"]>(null);
  const [placed, setPlaced] = useState(false);
  const [ins, setIns] = useState<Insights | null>(null);
  const [loadingI, setLoadingI] = useState(false);
  const [errI, setErrI] = useState(false);

  const near = step !== "rest";
  const showPoints = step !== "rest" && step !== "look";
  const split = useTween(showPoints ? "split" : "none", 2200);
  const trav = useTween(step === "reading" && nextKey ? `go-${nextKey}` : "idle", 2200);
  const dark = step === "unlit" || step === "notice" || step === "fourth";

  useEffect(() => {
    const to = near ? NEAR : FULL;
    const from = vbRef.current;
    const ms = near ? 2600 : 1600;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = reduce ? 1 : Math.min(1, (t - t0) / ms);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const v = from.map((a, i) => a + (to[i] - a) * e);
      vbRef.current = v;
      setVb(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [near]);

  async function loadVertex(key: VKey) {
    setLoadingV(true); setErrV(false);
    try {
      const previous = c ? c.order.slice(0, nDone).map((k) => ({ key: k, line: c.vertices[k]?.line, experiment: c.vertices[k]?.experiment, followup: c.vertices[k]?.followup })) : [];
      const r = await fetch("/api/journey/centre", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "vertex", answers, which: key, previous }) });
      if (!r.ok) throw new Error();
      const v: Vdata = (await r.json()).vertex;
      setVdata(v); setExp(v.experiment);
    } catch {
      setErrV(true);
    } finally {
      setLoadingV(false);
    }
  }
  useEffect(() => {
    if (step === "reading" && nextKey && !vdata && !loadingV && !errV) { loadVertex(nextKey); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, nextKey]);

  function resetSitting() {
    setVdata(null); setErrV(false); setAgreeV(null); setLine(""); setExp(""); setDid(null); setFnote(""); setNotice("");
  }

  function begin() {
    if (!start) return;
    onSave({ order: orderFrom(start, clockwise), vertices: {} });
    setStep("reading");
  }

  function saveFollowup() {
    if (!c || !prevKey || !prevRec || !did) return;
    onSave({ ...c, vertices: { ...c.vertices, [prevKey]: { ...prevRec, followup: { did, note: fnote.trim() } } } });
    setStep("reading");
  }

  async function submitLine() {
    const text = line.trim();
    if (!text) { setNotice("Write a few words first."); return; }
    setBusy(true); setNotice("");
    try {
      const r = await fetch("/api/journey/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      const d = await r.json();
      if (d.crisis) { setNotice(d.text); return; }
      setStep("try");
    } catch {
      setNotice("Couldn't save that just now. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function setExperiment() {
    if (!c || !nextKey || !vdata) return;
    const rec: VertexRecord = {
      reading: vdata.reading, evidence: vdata.evidence, agree: agreeV, question: vdata.question, line: line.trim(),
      experiment: exp.trim() || vdata.experiment, doneAt: new Date().toISOString(), dueAt: addDays(days).toISOString(),
    };
    onSave({ ...c, vertices: { ...c.vertices, [nextKey]: rec } });
    setJustKey(nextKey);
    resetSitting();
    setStep("close");
  }

  async function place() {
    const text = draft.trim();
    if (!text) { setNotice("Write a line first, or choose to skip."); return; }
    setBusy(true); setNotice("");
    try {
      const r = await fetch("/api/journey/centre", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "shadow", line: text, answers }) });
      const d = await r.json();
      if (d.crisis) { setNotice(d.text); return; }
      if (!r.ok) throw new Error();
      setShadow({ line: text, reading: d.reading, agree: null });
      setPlaced(true);
    } catch {
      setNotice("Couldn't read that just now. Try again, or skip.");
    } finally {
      setBusy(false);
    }
  }

  const vertexContext = () => (c ? c.order.map((k) => ({ key: k, ...c.vertices[k] })) : []);
  async function loadInsights() {
    setLoadingI(true); setErrI(false);
    try {
      const context = { vertices: vertexContext(), sides, shadow };
      const r = await fetch("/api/journey/centre", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "insights", answers, context }) });
      if (!r.ok) throw new Error();
      setIns({ ...(await r.json()).insights, agree: null });
    } catch {
      setErrI(true);
    } finally {
      setLoadingI(false);
    }
  }
  useEffect(() => {
    if (step === "notice" && !ins && !loadingI && !errI) { loadInsights(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  function finish() {
    if (!c) return;
    const mk = (k: VKey): Power => {
      const r = c.vertices[k];
      return { reading: r?.reading ?? "", evidence: r?.evidence ?? "", agree: r?.agree ?? null, line: r?.line ?? "", experiment: r?.experiment ?? "", followup: r?.followup };
    };
    onDone({ will: mk("will"), knowledge: mk("knowledge"), action: mk("action"), sides, shadow, insights: ins });
  }

  const go = (s: Step, label: string, disabled = false) => (
    <div className="mt-4"><button className={btn} onClick={() => setStep(s)} disabled={disabled}>{label}</button></div>
  );
  const yesNo = (value: boolean | null, set: (v: boolean) => void) => (
    <span className="ml-1 inline-flex gap-2">
      <button className={value === true ? chipOn : chip} onClick={() => set(true)}>Yes</button>
      <button className={value === false ? chipOn : chip} onClick={() => set(false)}>Not quite</button>
    </span>
  );
  const pow = (k: VKey | null) => POW.find((p) => p.key === k);
  const lit = (k: VKey) => !!c?.vertices[k];
  const nextP = pow(nextKey);

  return (
    <div className="mx-auto max-w-2xl rounded-[2rem] bg-[#FBF8F4] p-6 text-[#2A2640] sm:p-8">
      <style>{`@keyframes centre-breath{0%,100%{transform:scale(1);opacity:.95}50%{transform:scale(1.55);opacity:.5}}@media (prefers-reduced-motion: no-preference){.centre-breath{transform-box:fill-box;transform-origin:center;animation:centre-breath 4s ease-in-out infinite}}`}</style>

      <svg viewBox={vb.join(" ")} className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label="The yantra, moving in toward the bindu, with the first triangle forming around it">
        <defs>
          <mask id={mid}>
            <rect x={-12} y={-12} width={24} height={24} fill="#fff" />
            <polygon points={V.map((p) => p.join(",")).join(" ")} fill="#000" />
          </mask>
        </defs>

        <g fill="none" stroke={INK} strokeWidth={0.07} style={{ opacity: step === "rest" ? 0.55 : step === "look" ? 0.15 : 0.07, transition: "opacity 1.8s" }}>
          {Y.circles.map((r) => <circle key={r} r={r} />)}
          <path d={Y.squares} />
          {Y.triangles.map((d, i) => <path key={i} d={d} />)}
        </g>

        <rect x={-12} y={-12} width={24} height={24} fill={INK} mask={`url(#${mid})`} pointerEvents="none"
          style={{ opacity: dark ? (step === "unlit" ? 0.55 : 0.35) : 0, transition: "opacity 1.8s" }} />

        {SIDES.map(([a, b], i) => {
          const both = lit(VKEYS[a]) && lit(VKEYS[b]);
          const s = step === "sides" || dark ? sides[i] : null;
          const stroke = s === "flows" ? "#1D9E75" : s === "strained" ? "#D4537E" : "#7F77DD";
          const w = s === "flows" || step === "fourth" ? 0.09 : s === "strained" ? 0.07 : 0.06;
          return (
            <line key={i} x1={V[a][0]} y1={V[a][1]} x2={V[b][0]} y2={V[b][1]}
              stroke={stroke} strokeWidth={w} strokeLinecap="round"
              strokeDasharray={s === "strained" ? "0.12 0.1" : LEN[i]} strokeDashoffset={both ? 0 : LEN[i]}
              className="transition-[stroke-dashoffset,stroke] duration-[2200ms] motion-reduce:transition-none" />
          );
        })}

        {POW.map((p, i) => {
          const k = p.key as VKey;
          const isLit = lit(k);
          const arriving = step === "reading" && nextKey === k;
          const x = arriving ? BINDU[0] + (V[i][0] - BINDU[0]) * trav : BINDU[0] + (V[i][0] - BINDU[0]) * split;
          const y = arriving ? BINDU[1] + (V[i][1] - BINDU[1]) * trav : BINDU[1] + (V[i][1] - BINDU[1]) * split;
          const strong = isLit || arriving;
          return (
            <g key={p.key} style={{ opacity: showPoints ? 1 : 0, transition: "opacity 1s" }}>
              <circle cx={x} cy={y} r={strong ? 0.095 : 0.06} fill={strong ? p.color : "none"} stroke={p.color} strokeWidth={0.03} strokeOpacity={strong ? 1 : 0.55} />
              <text x={p.lx} y={p.ly} textAnchor={p.anchor} fontSize={0.2} fill={dark ? "#fff" : INK} fillOpacity={strong ? 1 : 0.45} style={{ opacity: split }}>{p.name}</text>
              <text x={p.lx} y={p.ly + 0.2} textAnchor={p.anchor} fontSize={0.13} fill={dark ? "#E9E4F7" : "#6B6788"} fillOpacity={strong ? 1 : 0.45} style={{ opacity: split }}>{p.sa}</text>
            </g>
          );
        })}

        {shadow && placed && step === "unlit" && (
          <text x={0} y={-1.5} textAnchor="middle" fontSize={0.16} fill="#E9E4F7">{shadow.line.length > 46 ? shadow.line.slice(0, 46) + "…" : shadow.line}</text>
        )}

        <circle className="centre-breath" cx={BINDU[0]} cy={BINDU[1]} r={step === "fourth" ? 0.26 : near ? 0.12 : 0.16} fill="#A62B17" />
      </svg>

      <div className="mt-4 rounded-2xl bg-[#F1ECF9] p-5" aria-live="polite">
        {step === "rest" && (
          <>
            <p className="text-sm text-[#8A86A5]">After the ninth answer</p>
            <h2 className="mt-1 font-serif text-3xl">You have reached the centre.</h2>
            <p className="mt-2 text-[#6B6788]">Rest here for a few breaths. The point is breathing now, four seconds to a cycle.</p>
            {go("look", "I am here")}
          </>
        )}
        {step === "look" && (
          <>
            <h2 className="font-serif text-3xl">Before anything grew, there was only this.</h2>
            <p className="mt-2 leading-relaxed text-[#6B6788]">Awareness, undivided. To become anything, it had to choose where to look. Whatever it did not look at became the unlit part of you.</p>
            {go("way", "Go on")}
          </>
        )}
        {step === "way" && (
          <>
            <h2 className="font-serif text-3xl">The seed divides into three.</h2>
            <p className="mt-2 leading-relaxed text-[#6B6788]">The centre stays whole, and three points go out from it: what you want, what you know, and what you do. Each takes one short sitting. You will light one now and return for the others over about two weeks.</p>
            <p className="mt-4 font-medium">Where will you begin?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {POW.map((p) => <button key={p.key} className={start === p.key ? chipOn : chip} onClick={() => setStart(p.key as VKey)}>{p.plain}</button>)}
            </div>
            <p className="mt-4 font-medium">Which way round?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button className={clockwise ? chipOn : chip} onClick={() => setClockwise(true)}>Clockwise</button>
              <button className={!clockwise ? chipOn : chip} onClick={() => setClockwise(false)}>Anticlockwise</button>
            </div>
            {start && <p className="mt-3 text-sm text-[#6B6788]">Your order: {orderFrom(start, clockwise).map((k) => pow(k)?.plain.toLowerCase()).join(", then ")}.</p>}
            <p className="mt-2 text-xs text-[#8A86A5]">Traditions trace the figure in both directions. Neither is wrong.</p>
            <div className="mt-4"><button className={btn} onClick={begin} disabled={!start}>Begin with {start ? pow(start)?.plain.toLowerCase() : "…"}</button></div>
          </>
        )}
        {step === "wait" && prevRec && (
          <>
            <h2 className="font-serif text-3xl">Your next point opens on {fmtDate(prevRec.dueAt)}.</h2>
            <p className="mt-2 leading-relaxed text-[#6B6788]">The practice works better with a gap, so there is something to tell me about. You are free to continue now if you would like to.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button className={btn} onClick={() => setStep("callback")}>Continue now</button>
              <button className={ghostBtn} onClick={onExit}>Come back later</button>
            </div>
          </>
        )}
        {step === "callback" && prevRec && (
          <>
            <p className="text-sm text-[#8A86A5]">Before the next point</p>
            <h2 className="mt-1 font-serif text-3xl">How did it go?</h2>
            <p className="mt-2 text-[#6B6788]">Last time you set out to try:</p>
            <p className="mt-1 italic">{prevRec.experiment}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className={did === "yes" ? chipOn : chip} onClick={() => setDid("yes")}>I tried it</button>
              <button className={did === "partly" ? chipOn : chip} onClick={() => setDid("partly")}>Partly</button>
              <button className={did === "no" ? chipOn : chip} onClick={() => setDid("no")}>I didn&apos;t get to it</button>
            </div>
            <textarea value={fnote} onChange={(e) => setFnote(e.target.value)} rows={3} placeholder="What happened, or what got in the way? (optional)" className={area} />
            <div className="mt-4"><button className={btn} onClick={saveFollowup} disabled={!did}>Continue</button></div>
          </>
        )}
        {step === "reading" && nextP && (
          <>
            <p className="text-sm text-[#8A86A5]">Point {nDone + 1} of 3</p>
            <h2 className="mt-1 font-serif text-3xl" style={{ color: nextP.color }}>{nextP.plain}</h2>
            <p className="text-xs text-[#8A86A5]">{nextP.name} · {nextP.sa}</p>
            {loadingV && <p className="mt-4 text-[#8A86A5]">Listening to what you wrote…</p>}
            {errV && <p className="mt-4 text-sm text-[#C0604F]" role="alert">Couldn&apos;t read your words just now. <button className="underline" onClick={() => nextKey && loadVertex(nextKey)}>Try again</button></p>}
            {vdata && (
              <>
                <p className="mt-3">{vdata.reading}</p>
                {vdata.evidence && <p className="mt-1 text-sm italic text-[#8A86A5]">From: {vdata.evidence}</p>}
                <p className="mt-3 text-sm text-[#6B6788]">Is this you?{yesNo(agreeV, setAgreeV)}</p>
                {go("ask", "Go deeper")}
              </>
            )}
          </>
        )}
        {step === "ask" && vdata && nextP && (
          <>
            <h2 className="font-serif text-3xl">A question to go deeper</h2>
            <p className="mt-2">{vdata.question}</p>
            <textarea value={line} onChange={(e) => { setLine(e.target.value); setNotice(""); }} rows={4} placeholder="A real moment, in a few sentences." className={area} />
            {notice && <p role="alert" className="mt-2 text-sm text-[#C0604F]">{notice}</p>}
            <div className="mt-4"><button className={btn} onClick={submitLine} disabled={busy}>Continue</button></div>
          </>
        )}
        {step === "try" && vdata && nextP && (
          <>
            <h2 className="font-serif text-3xl">A small experiment</h2>
            <p className="mt-2 text-[#6B6788]">Something small to try before you come back. Change it so it fits your life.</p>
            <textarea value={exp} onChange={(e) => setExp(e.target.value)} rows={3} className={area} />
            <p className="mt-4 text-sm text-[#6B6788]">Come back to light the next point in:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button className={days === 3 ? chipOn : chip} onClick={() => setDays(3)}>3 days</button>
              <button className={days === 7 ? chipOn : chip} onClick={() => setDays(7)}>A week</button>
            </div>
            <div className="mt-4"><button className={btn} onClick={setExperiment}>Light this point</button></div>
          </>
        )}
        {step === "close" && c && (
          <>
            <h2 className="font-serif text-3xl">{pow(justKey)?.plain} is lit.</h2>
            <p className="mt-2 leading-relaxed text-[#6B6788]">The seed has divided, and the centre is still whole.</p>
            {nDone < 3 && c && prevRec ? (
              <>
                <p className="mt-3">Your next point opens on {fmtDate(prevRec.dueAt)}. Come back and tell me how the experiment went.</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button className={btn} onClick={() => downloadIcs(new Date(prevRec.dueAt))}>Add a reminder to my calendar</button>
                  <button className={ghostBtn} onClick={() => setStep("callback")}>Continue now</button>
                  <button className={ghostBtn} onClick={onExit}>Leave for now</button>
                </div>
                <p className="mt-3 text-xs text-[#8A86A5]">Your progress is saved in this browser. Use the same browser when you return.</p>
              </>
            ) : (
              <>
                <p className="mt-3">All three points are lit. The triangle is closed.</p>
                {go("sides", "Look at the three sides")}
              </>
            )}
          </>
        )}
        {step === "sides" && (
          <>
            <h2 className="font-serif text-3xl">The three sides</h2>
            <p className="mt-2 text-sm text-[#6B6788]">Each side is a relationship between two of your points. Choose what is true for you, and the line will show it.</p>
            <div className="mt-3 divide-y divide-[#E3DDF0]">
              {SIDE_Q.map((q, i) => (
                <div key={q} className="py-3">
                  <p className="mb-2">{q}</p>
                  <span className="inline-flex gap-2">
                    <button className={sides[i] === "flows" ? chipOn : chip} onClick={() => setSides(sides.map((s, j) => (j === i ? "flows" : s)))}>It flows</button>
                    <button className={sides[i] === "strained" ? chipOn : chip} onClick={() => setSides(sides.map((s, j) => (j === i ? "strained" : s)))}>It is strained</button>
                  </span>
                </div>
              ))}
            </div>
            {go("unlit", "Continue")}
          </>
        )}
        {step === "unlit" && (
          <>
            <h2 className="font-serif text-3xl">The unlit part</h2>
            <p className="mt-2 leading-relaxed text-[#6B6788]">To become who you are, you stopped looking at something. You cannot see it directly, so come at it sideways.</p>
            {!placed ? (
              <>
                <div className="mt-3 flex flex-wrap gap-2">{HINTS.map((h) => <button key={h} className={hint === h ? chipOn : chip} onClick={() => setHint(h)}>{h}</button>)}</div>
                <textarea value={draft} onChange={(e) => { setDraft(e.target.value); setNotice(""); }} rows={3} placeholder={hint || "Write one line"} className={area} />
                {notice && <p role="alert" className="mt-2 text-sm text-[#C0604F]">{notice}</p>}
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <button className={btn} onClick={place} disabled={busy}>{busy ? "Placing…" : "Place it in the dark"}</button>
                  <button className="text-sm text-[#8A86A5] underline" onClick={() => { setShadow(null); setPlaced(true); }}>I&apos;d rather not say</button>
                </div>
              </>
            ) : (
              <>
                {shadow ? (
                  <>
                    <p className="mt-3">{shadow.reading}</p>
                    <p className="mt-2 text-sm text-[#6B6788]">Does this fit?{yesNo(shadow.agree, (v) => setShadow({ ...shadow, agree: v }))}</p>
                  </>
                ) : <p className="mt-3 text-[#6B6788]">It stays unlit. That is allowed.</p>}
                {go("notice", "Continue")}
              </>
            )}
          </>
        )}
        {step === "notice" && (
          <>
            <h2 className="font-serif text-3xl">What I notice</h2>
            {loadingI && <p className="mt-3 text-[#8A86A5]">Reading everything you have written…</p>}
            {errI && (
              <p className="mt-3 text-sm text-[#C0604F]" role="alert">
                Couldn&apos;t put this together just now. <button className="underline" onClick={loadInsights}>Try again</button> or <button className="underline" onClick={() => setStep("fourth")}>skip this</button>
              </p>
            )}
            {ins && (
              <div className="mt-3 space-y-5">
                <div>
                  <p className="text-sm text-[#8A86A5]">A pattern{ins.from.length > 0 && ` · from your answers ${ins.from.join(" and ")}`}</p>
                  <p className="mt-1 leading-relaxed">{ins.pattern}</p>
                  <p className="mt-2 text-sm text-[#6B6788]">Does this fit?{yesNo(ins.agree, (v) => setIns({ ...ins, agree: v }))}</p>
                </div>
                {ins.tension && <div><p className="text-sm text-[#8A86A5]">Where it pulls</p><p className="mt-1">{ins.tension}</p></div>}
                <div><p className="text-sm text-[#8A86A5]">Try this week</p><p className="mt-1">{ins.experiment}</p></div>
                {ins.question && <div><p className="text-sm text-[#8A86A5]">A question to carry</p><p className="mt-1 font-serif text-xl">{ins.question}</p></div>}
              </div>
            )}
            {go("fourth", "Continue", loadingI || (!ins && !errI))}
          </>
        )}
        {step === "fourth" && (
          <>
            <h2 className="font-serif text-3xl">The Fourth</h2>
            <p className="mt-2 leading-relaxed text-[#6B6788]">You are not the will, the knowing or the doing. One in you has been watching all three. One tradition calls it the Fourth, and places it at the centre of the bindu. From the full comes the full, and the centre is not diminished.</p>
            <p className="mt-3">Next, your twin takes shape.</p>
            {error && <p role="alert" className="mt-3 text-sm text-[#C0604F]">{error}</p>}
            <div className="mt-4"><button className={btn} onClick={finish} disabled={finishing}>{finishing ? "Building your twin…" : "See your twin"}</button></div>
          </>
        )}
      </div>
      <p className="mt-4 text-center text-xs text-[#8A86A5]">A reflection, not therapy. If this stirs something heavy, please talk to someone you trust.</p>
    </div>
  );
}