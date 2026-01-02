"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function SankalpaCommitPage() {
  const router = useRouter();
  const [sankalpa, setSankalpa] = useState("");
  const [name, setName] = useState("");
  const [duration, setDuration] = useState(7);
  const [committing, setCommitting] = useState(false);

  // Load pending Sankalpa from localStorage (from previous page)
  useEffect(() => {
    const stored = localStorage.getItem("pendingSankalpa");
    if (stored) {
      const data = JSON.parse(stored);
      setSankalpa(data.sankalpa || "");
      setDuration(data.duration || 7);
    }
  }, []);

  function handleCommit() {
    if (!name.trim()) {
      alert("Please enter your name to make the commitment.");
      return;
    }

    setCommitting(true);

    const pendingSankalpa = {
      sankalpa,
      duration,
      startDate: new Date().toISOString(),
      name,
    };

    // Save to localStorage before auth
    localStorage.setItem("pendingSankalpa", JSON.stringify(pendingSankalpa));

    // Redirect to auth flow
    localStorage.setItem("auth:returnTo", "/shakti-rhythm/pay");
    router.push("/auth");

    //router.push("/auth?next=/sankalpa/commit");
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-slate-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full p-8 bg-white rounded-2xl shadow-xl border border-amber-200"
      >
        <h1 className="text-3xl font-semibold mb-6 text-center">
          Take Your Sankalpa
        </h1>

        <section className="mb-6">
          <h2 className="text-xl font-medium mb-2">Your Sankalpa</h2>
          <div className="rounded-xl bg-amber-100 p-5 border border-amber-300 italic text-slate-800">
            {sankalpa || "No Sankalpa found. Please go back and refine your vision."}
          </div>
        </section>

        <section className="mb-6">
          <label className="block font-medium mb-2">
            Your Name (for the commitment)
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-xl border border-slate-300 p-3"
          />
        </section>

        <section className="mb-6">
          <label className="block font-medium mb-2">Duration</label>
          <div className="flex gap-4">
            {[7, 21, 30].map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`px-4 py-2 rounded-lg border ${
                  duration === d
                    ? "bg-amber-600 text-white border-amber-600"
                    : "bg-white text-slate-800 border-slate-300"
                }`}
              >
                {d} days
              </button>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <p className="text-slate-700 italic">
            By committing, you take this Sankalpa to gently align your thoughts,
            speech, and actions for the selected duration.
          </p>
        </section>

        <button
          onClick={handleCommit}
          disabled={committing || !sankalpa}
          className="w-full rounded-xl bg-amber-600 text-white px-6 py-3 text-lg font-medium hover:bg-amber-700 transition"
        >
          {committing ? "Committing…" : "Commit & Proceed"}
        </button>
      </motion.div>
    </main>
  );
}
