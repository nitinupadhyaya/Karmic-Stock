'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from "next/navigation";




type Faculty = 'manas' | 'buddhi' | 'ahamkara' | 'citta';

const FACULTIES: Faculty[] = ['manas', 'citta', 'ahamkara', 'buddhi'];

const heatColor = (score: number) => {
  if (score >= 70) return 'bg-rose-500';
  if (score >= 40) return 'bg-amber-400';
  return 'bg-emerald-400';
};

export default function AntahkaranaResultPage() {
  const router = useRouter();
  const [scores, setScores] = useState<Record<Faculty, number> | null>(null);
  const [primary, setPrimary] = useState<Faculty | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('antahkaranaScores');
    if (!stored) return;

    const parsed = JSON.parse(stored) as Record<Faculty, number>;
    setScores(parsed);

    const sorted = Object.entries(parsed).sort((a, b) => b[1] - a[1]);
    setPrimary(sorted[0][0] as Faculty);
  }, []);

  if (!scores || !primary) return null;

  const ahamkaraIntensity = scores.ahamkara;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-rose-50 px-6 py-20">
      <div className="max-w-5xl mx-auto space-y-20">

        {/* Header */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="font-serif text-4xl text-slate-900">
            Your inner configuration — today
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            This is not a diagnosis or a label.  
            It shows where awareness is most engaged — and where friction is arising.
          </p>
        </motion.section>

        {/* Subtle Body Heat Map */}
        <motion.section className="flex flex-col items-center gap-8">

          <div className="relative w-80 h-80 rounded-full bg-white shadow-xl border border-amber-100 flex items-center justify-center">

            {/* Ahamkara Ring */}
            <div
              className="absolute inset-0 rounded-full border-indigo-500 pointer-events-none"
              style={{
                borderWidth: Math.max(2, ahamkaraIntensity / 12),
                opacity: ahamkaraIntensity / 100,
              }}
            />
            <span className="absolute -top-8 text-2xl text-amber-600">
              Ahaṅkāra · Identification
            </span>

            {/* Faculty Nodes */}
            {FACULTIES.map((f) => {
              const positions: Record<Faculty, string> = {
                manas: 'bottom-3 left-1/2 -translate-x-1/2',
                citta: 'left-3 top-1/2 -translate-y-1/2',
                ahamkara: 'right-3 top-1/2 -translate-y-1/2',
                buddhi: 'top-3 left-1/2 -translate-x-1/2',
              };

              return (
                <motion.div
                  key={f}
                  animate={{ scale: f === primary ? 1.15 : 1 }}
                  className={`absolute ${positions[f]} px-4 py-2 rounded-2xl text-sm font-medium text-white shadow-lg
                    ${heatColor(scores[f])}
                  `}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </motion.div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex gap-6 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              Supportive
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              Active
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              Friction
            </span>
          </div>

        </motion.section>

        {/* Growth Trajectory */}
        <motion.section className="bg-white/90 backdrop-blur rounded-4xl p-10 shadow-xl border border-amber-100 space-y-6">
          <h2 className="font-serif text-2xl text-slate-900">
            How growth happens from here
          </h2>

          <p className="text-slate-700 leading-relaxed">
            Progress in this system does not mean suppressing any faculty.
            It happens when <strong>Buddhi gently contextualizes</strong>,
            <strong>Manas completes experience</strong>,
            <strong>Citta releases repetition</strong>,
            and <strong>Ahaṅkāra loosens ownership</strong>.
          </p>

          <p className="text-slate-600 italic">
            Stillness is not a state we force — it is what remains when interference reduces.
          </p>
        </motion.section>

        {/* Continuation */}
        <motion.section className="text-center space-y-6">
          <p className="text-slate-600">
            If you’d like, we can remember this configuration and support its natural evolution.
          </p>

          <button
  onClick={() => {
    localStorage.setItem("auth:returnTo", "/antahkarana/result");
    router.push("/auth");
  }}
  className="inline-block px-10 py-4 rounded-3xl bg-gradient-to-r from-amber-500 to-rose-500
    text-white font-serif font-bold shadow-xl hover:scale-[1.03] transition"
>
  Continue this journey
</button>
        </motion.section>

      </div>
    </div>
  );
}
