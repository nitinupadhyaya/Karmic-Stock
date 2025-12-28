'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type Faculty = 'manas' | 'buddhi' | 'ahamkara' | 'citta';

interface FacultyContent {
  title: string;
  description: string;
  immediatePractice: string;
  dailyPractice: string;
  verse?: string;
}

const FACULTY_MAP: Record<Faculty, FacultyContent> = {
  manas: {
    title: 'Manas — Emotional Reactivity',
    description:
      'Your emotional system appears highly active right now. Feelings arise quickly and strongly, often before the mind has time to process them. This does not mean something is wrong — it simply means your nervous system is speaking loudly.',
    immediatePractice:
      'Pause and place one hand on your chest and one on your abdomen. Breathe slowly for 90 seconds, allowing sensations to settle without trying to change them.',
    dailyPractice:
      'Once a day, spend 5 minutes noticing bodily sensations without naming emotions or stories. Let feelings move like weather.',
    verse:
      '“Sukha-duḥkhe same kṛtvā…” — Gītā 2.38 (Equanimity begins by allowing sensation without resistance.)',
  },
  buddhi: {
    title: 'Buddhi — Meaning & Interpretation',
    description:
      'Your system is seeking clarity. When emotions arise, the mind naturally tries to understand, explain, or resolve them. Distress may come not from the event itself, but from uncertainty about what it means.',
    immediatePractice:
      'Write one sentence beginning with: “The meaning I am giving this situation is…” and notice that this meaning is an interpretation, not a fact.',
    dailyPractice:
      'Practice separating observation from interpretation once a day. Ask: “What happened?” vs “What am I concluding?”',
    verse:
      '“Vyavasāyātmikā buddhiḥ…” — Gītā 2.41 (Clarity comes from steady discernment, not over-analysis.)',
  },
  ahamkara: {
    title: 'Ahaṅkāra — Sense of Self',
    description:
      'The experience is touching your sense of identity or self-worth. Emotional pain here often feels personal — as if something is being said about who you are.',
    immediatePractice:
      'Gently say to yourself: “This experience is happening to me, but it is not defining me.” Let the words land without forcing belief.',
    dailyPractice:
      'Once daily, write one quality you value in yourself that is not dependent on others’ responses.',
    verse:
      '“Na hanyate hanyamāne śarīre…” — Gītā 2.20 (The Self is untouched by passing experiences.)',
  },
  citta: {
    title: 'Citta — Emotional Memory & Patterning',
    description:
      'Your emotional system is drawing from stored impressions. The intensity may come from repetition — this moment echoes previous experiences.',
    immediatePractice:
      'Place a hand on the heart and say internally: “This is now. That was then.” Repeat slowly.',
    dailyPractice:
      'Spend 5 minutes journaling recurring emotional themes without trying to resolve them — simply noticing repetition loosens it.',
    verse:
      '“Saṁskāra-śeṣaḥ…” — Yogasūtra 1.18 (Patterns soften through awareness, not force.)',
  },
};

export default function AntahkaranaResult() {
  const [primary, setPrimary] = useState<Faculty | null>(null);
  const [secondary, setSecondary] = useState<Faculty | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('antahkaranaScores');
    if (!stored) return;

    const scores = JSON.parse(stored) as Record<Faculty, number>;
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);

    setPrimary(sorted[0][0] as Faculty);
    if (sorted[1][1] > 0) setSecondary(sorted[1][0] as Faculty);
  }, []);

  if (!primary) return null;

  const main = FACULTY_MAP[primary];
  const secondaryContent = secondary ? FACULTY_MAP[secondary] : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 px-6 py-20 flex justify-center">
      <div className="max-w-3xl w-full">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/90 backdrop-blur rounded-4xl p-12 shadow-xl border border-amber-100"
        >
          <h1 className="font-serif text-3xl text-slate-900 mb-6">
            Your inner system right now
          </h1>

          <h2 className="font-serif text-xl text-amber-700 mb-4">
            {main.title}
          </h2>

          <p className="text-slate-700 leading-relaxed mb-8">
            {main.description}
          </p>

          <div className="bg-amber-50/70 rounded-3xl p-6 mb-6">
            <h3 className="font-semibold text-slate-800 mb-2">
              Right now
            </h3>
            <p className="text-slate-700">{main.immediatePractice}</p>
          </div>

          <div className="bg-rose-50/70 rounded-3xl p-6 mb-8">
            <h3 className="font-semibold text-slate-800 mb-2">
              Daily support
            </h3>
            <p className="text-slate-700">{main.dailyPractice}</p>
          </div>

          {main.verse && (
            <p className="italic text-slate-500 mb-10">
              {main.verse}
            </p>
          )}

          {secondaryContent && (
            <div className="border-t border-slate-200 pt-6">
              <p className="text-sm text-slate-500 mb-2">
                You may also notice an influence of:
              </p>
              <p className="text-slate-700">
                <strong>{secondaryContent.title}</strong> — working alongside the primary response.
              </p>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}
