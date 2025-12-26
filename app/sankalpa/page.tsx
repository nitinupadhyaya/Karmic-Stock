"use client";

import { useState } from "react";
import {
  refineSankalpa,
  reflectAlignment,
  saveSankalpaBoard,
} from "@/lib/sankalpa-actions";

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

  async function handleRefine() {
    if (!vision.trim()) return;
    setLoadingRefine(true);
    try {
      const refined = await refineSankalpa(vision);
      setSankalpa(refined);
    } finally {
      setLoadingRefine(false);
    }
  }

  async function handleReflect() {
    if (!sankalpa.trim()) return;
    setLoadingReflect(true);
    try {
      const result = await reflectAlignment({
        sankalpa,
        thought,
        speech,
        action,
      });
      setReflection(result);
    } finally {
      setLoadingReflect(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      await saveSankalpaBoard({
        vision,
        sankalpa,
        thought,
        speech,
        action,
        reflection,
      });
      alert("Saved. You can return to this anytime.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-16 text-slate-800">

        {/* ───────────────── HERO ───────────────── */}

        <section className="mb-20 text-center">
          <h1 className="text-3xl font-semibold mb-4">
            Manifestation, Explained Clearly
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            This is not magical thinking. Manifestation works by shaping
            attention, identity, and daily behavior — principles shared by
            psychology and Indian philosophy.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Attention Filtering",
                text: "Your intent trains what you notice and ignore.",
              },
              {
                title: "Identity Reinforcement",
                text: "Sankalpa shapes who you are becoming.",
              },
              {
                title: "Behavioral Consistency",
                text: "Aligned karma reduces self-sabotage.",
              },
              {
                title: "Emotional Regulation",
                text: "Less inner conflict, steadier energy.",
              },
              {
                title: "Compounding Effects",
                text: "Small aligned actions add up over time.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-gradient-to-br from-white to-amber-50 border border-amber-100 p-5 shadow-sm text-left"
              >
                <h3 className="font-medium mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ───────────────── VISION ───────────────── */}

        <section className="mb-20">
          <h2 className="text-2xl font-semibold mb-3">1. Your Vision</h2>
          <p className="text-slate-600 mb-4">
            Describe what you wish to cultivate or move toward.
            This does not need to be precise or spiritual.
          </p>

          <textarea
            value={vision}
            onChange={(e) => setVision(e.target.value)}
            placeholder="Example: I want to build a successful and meaningful business."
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

        {/* ───────────────── SANKALPA ───────────────── */}

        {sankalpa && (
          <section className="mb-20">
            <h2 className="text-2xl font-semibold mb-3">2. Your Sankalpa</h2>
            <p className="text-slate-600 mb-4">
              A Sankalpa is an inner resolve — how you commit to act,
              regardless of outcomes.
            </p>

            <div className="rounded-xl bg-gradient-to-r from-amber-100 to-amber-50 border border-amber-300 p-5">
              <p className="italic text-slate-800">{sankalpa}</p>
            </div>
          </section>
        )}

        {/* ───────────────── KARMA ALIGNMENT ───────────────── */}

        {sankalpa && (
          <section className="mb-20">
            <h2 className="text-2xl font-semibold mb-6">
              3. Daily Karma Alignment
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Thought */}
              <div className="rounded-xl bg-white/80 backdrop-blur border border-slate-200 p-4">
                <h3 className="font-medium mb-2">🧠 Thought</h3>
                <p className="text-xs text-slate-600 mb-2">
                  What thoughts repeat most often around this Sankalpa?
                </p>
                <textarea
                  value={thought}
                  onChange={(e) => setThought(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border p-2"
                />
              </div>

              {/* Speech */}
              <div className="rounded-xl bg-white/80 backdrop-blur border border-slate-200 p-4">
                <h3 className="font-medium mb-2">🗣 Speech</h3>
                <p className="text-xs text-slate-600 mb-2">
                  What do you say — aloud or internally — that shapes direction?
                </p>
                <textarea
                  value={speech}
                  onChange={(e) => setSpeech(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border p-2"
                />
              </div>

              {/* Action */}
              <div className="rounded-xl bg-white/80 backdrop-blur border border-slate-200 p-4">
                <h3 className="font-medium mb-2">👐 Action</h3>
                <p className="text-xs text-slate-600 mb-2">
                  What small, repeated actions influence momentum?
                </p>
                <textarea
                  value={action}
                  onChange={(e) => setAction(e.target.value)}
                  rows={4}
                  className="w-full rounded-md border p-2"
                />
              </div>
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

        {/* ───────────────── AI REFLECTION ───────────────── */}

        {reflection && (
          <section className="mb-20 rounded-xl bg-slate-50 border border-slate-200 p-6">
            <h3 className="font-medium mb-2">Reflection</h3>
            <p className="text-slate-700 leading-relaxed">{reflection}</p>
          </section>
        )}

        {/* ───────────────── SAVE + CTA ───────────────── */}

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="rounded-md bg-amber-500 px-6 py-3 text-white hover:bg-amber-600 disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save & return later"}
          </button>

          <a
            href="/prescription/preview"
            className="rounded-md border border-slate-300 px-6 py-3 text-center hover:bg-slate-50"
          >
            Explore the 7-Day Emotional Reset
          </a>
        </div>

        <p className="mt-16 text-xs text-slate-500 leading-relaxed">
          Disclaimer: This tool supports reflection and emotional clarity.
          It does not predict, promise, or guarantee outcomes.
        </p>
      </div>
    </main>
  );
}
