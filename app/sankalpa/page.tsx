"use client";

import { useState } from "react";

export default function SankalpaPage() {
  const [vision, setVision] = useState("");
  const [sankalpa, setSankalpa] = useState("");

  const [thought, setThought] = useState("");
  const [speech, setSpeech] = useState("");
  const [action, setAction] = useState("");

  const [reflection, setReflection] = useState("");

  const [loadingRefine, setLoadingRefine] = useState(false);
  const [loadingReflect, setLoadingReflect] = useState(false);
  const [saving, setSaving] = useState(false);

  /* ───────────────── REFINE SANKALPA ───────────────── */

  async function handleRefine() {
    if (!vision.trim()) return;

    setLoadingRefine(true);
    try {
      const res = await fetch("/api/sankalpa/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vision }),
      });

      if (!res.ok) throw new Error("Refine failed");

      const data = await res.json();
      setSankalpa(data.sankalpa);
    } catch (err) {
      alert("Unable to refine Sankalpa. Please try again.");
    } finally {
      setLoadingRefine(false);
    }
  }

  /* ───────────────── REFLECT ALIGNMENT ───────────────── */

  async function handleReflect() {
    if (!sankalpa.trim()) return;

    setLoadingReflect(true);
    try {
      const res = await fetch("/api/sankalpa/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sankalpa,
          thought,
          speech,
          action,
        }),
      });

      if (!res.ok) throw new Error("Reflection failed");

      const data = await res.json();
      setReflection(data.reflection);
    } catch {
      alert("Unable to reflect right now.");
    } finally {
      setLoadingReflect(false);
    }
  }

  /* ───────────────── SAVE (stub for now) ───────────────── */

  async function handleSave() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert("Saved. You can return to this anytime.");
    }, 600);
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-16 text-slate-800">

        {/* HERO */}
        <section className="mb-20 text-center">
          <h1 className="text-3xl font-semibold mb-4">
            Manifestation, Explained Clearly
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Not magical thinking. This works by aligning attention, identity,
            and daily behavior — principles shared by psychology and Indian philosophy.
          </p>
        </section>

        {/* VISION */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold mb-3">1. Your Vision</h2>

          <textarea
            value={vision}
            onChange={(e) => setVision(e.target.value)}
            placeholder="Example: I want to build a business that is financially stable and meaningful."
            className="w-full rounded-xl border border-slate-300 p-4 min-h-[100px]"
          />

          <button
            onClick={handleRefine}
            disabled={loadingRefine}
            className="mt-4 rounded-lg bg-slate-900 text-white px-6 py-2"
          >
            {loadingRefine ? "Refining…" : "Refine into a Sankalpa"}
          </button>
        </section>

        {/* SANKALPA */}
        {sankalpa && (
          <section className="mb-20">
            <h2 className="text-2xl font-semibold mb-3">2. Your Sankalpa</h2>

            <div className="rounded-xl bg-gradient-to-r from-amber-100 to-amber-50 border border-amber-300 p-5">
              <p className="italic text-slate-800">{sankalpa}</p>
            </div>
          </section>
        )}

        {/* KARMA */}
        {sankalpa && (
          <section className="mb-20">
            <h2 className="text-2xl font-semibold mb-6">3. Daily Karma Alignment</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "🧠 Thought", value: thought, set: setThought },
                { label: "🗣 Speech", value: speech, set: setSpeech },
                { label: "👐 Action", value: action, set: setAction },
              ].map((k) => (
                <div key={k.label} className="rounded-xl bg-white border p-4">
                  <h3 className="font-medium mb-2">{k.label}</h3>
                  <textarea
                    value={k.value}
                    onChange={(e) => k.set(e.target.value)}
                    rows={4}
                    className="w-full rounded-md border p-2"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleReflect}
              disabled={loadingReflect}
              className="mt-6 rounded-lg bg-amber-600 text-white px-6 py-2"
            >
              {loadingReflect ? "Reflecting…" : "Reflect on Alignment"}
            </button>
          </section>
        )}

        {/* REFLECTION */}
        {reflection && (
          <section className="mb-20 rounded-xl bg-slate-50 border p-6">
            <p className="text-slate-700">{reflection}</p>
          </section>
        )}

        {/* CTA */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-md bg-amber-500 px-6 py-3 text-white"
        >
          {saving ? "Saving…" : "Save & return later"}
        </button>

        <p className="mt-12 text-xs text-slate-500">
          Disclaimer: This tool supports clarity and alignment, not guaranteed outcomes.
        </p>
      </div>
    </main>
  );
}
