'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

type Faculty = 'manas' | 'buddhi' | 'ahamkara' | 'citta';

interface FacultyContent {
  title: string;
  description: string;
  healthyExpression: string;
  immediatePractice: string;
  dailyPractice: string;
  verse?: string;
}

const FACULTY_MAP: Record<Faculty, FacultyContent> = {
  manas: {
    title: 'Manas — Emotional Reactivity',
    description:
      'Your emotional system is highly active right now. Feelings arise quickly, often before they are processed.',
    healthyExpression:
      'Manas is healthy when emotions are felt fully but allowed to pass without overwhelm.',
    immediatePractice:
      'Place one hand on the chest and one on the abdomen. Breathe slowly for 90 seconds.',
    dailyPractice:
      'Spend 5 minutes noticing sensations without naming or analysing them.',
    verse:
      '“Sukha-duḥkhe same kṛtvā…” — Gītā 2.38',
  },
  buddhi: {
    title: 'Buddhi — Discernment & Meaning',
    description:
      'Your system seeks clarity through understanding. Distress may arise from over-interpretation.',
    healthyExpression:
      'Buddhi is healthy when it interprets calmly, without urgency or self-judgement.',
    immediatePractice:
      'Write: “The meaning I am giving this situation is…”',
    dailyPractice:
      'Separate observation from interpretation once daily.',
    verse:
      '“Vyavasāyātmikā buddhiḥ…” — Gītā 2.41',
  },
  ahamkara: {
    title: 'Ahaṅkāra — Sense of Self',
    description:
      'The experience is touching your identity or self-worth.',
    healthyExpression:
      'Ahaṅkāra is healthy when identity is flexible and not threatened by events.',
    immediatePractice:
      'Repeat gently: “This experience is happening to me, not defining me.”',
    dailyPractice:
      'Write one self-value not dependent on others.',
    verse:
      '“Na hanyate hanyamāne śarīre…” — Gītā 2.20',
  },
  citta: {
    title: 'Citta — Emotional Memory',
    description:
      'Your reactions may echo past experiences stored as emotional impressions.',
    healthyExpression:
      'Citta is healthy when memories inform but do not dominate the present.',
    immediatePractice:
      'Say internally: “This is now. That was then.”',
    dailyPractice:
      'Journal recurring emotional themes for 5 minutes.',
    verse:
      '“Saṁskāra-śeṣaḥ…” — Yogasūtra 1.18',
  },
};

export default function AntahkaranaResult() {
  const [primary, setPrimary] = useState<Faculty | null>(null);
  const [secondary, setSecondary] = useState<Faculty | null>(null);
  const router = useRouter();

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

  const handleSaveAndSignup = () => {
    localStorage.setItem(
      'pendingAntahkaranaResult',
      JSON.stringify({
        primary,
        secondary,
        timestamp: Date.now(),
      })
    );

    localStorage.setItem(
      'postAuthRedirect',
      '/antahkarana/results'
    );

    router.push('/auth');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 px-6 py-20 flex justify-center">
      <div className="max-w-3xl w-full">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/90 backdrop-blur rounded-4xl p-12 shadow-xl border border-amber-100"
        >
          <h1 className="font-serif text-3xl text-slate-900 mb-4">
            Your inner system right now
          </h1>

          <p className="text-slate-600 mb-8">
            This is not a label. It is a snapshot of where your inner energy is most active at this moment.
          </p>

          {/* Primary */}
          <h2 className="font-serif text-xl text-amber-700 mb-2">
            {main.title}
          </h2>

          <p className="text-slate-700 mb-4">{main.description}</p>

          <p className="text-sm text-slate-600 mb-6">
            <strong>Healthy expression:</strong> {main.healthyExpression}
          </p>

          {/* Practices */}
          <div className="bg-amber-50/70 rounded-3xl p-6 mb-4">
            <h3 className="font-semibold mb-1">Right now</h3>
            <p>{main.immediatePractice}</p>
          </div>

          <div className="bg-rose-50/70 rounded-3xl p-6 mb-6">
            <h3 className="font-semibold mb-1">Daily support</h3>
            <p>{main.dailyPractice}</p>
          </div>

          {main.verse && (
            <p className="italic text-slate-500 mb-8">{main.verse}</p>
          )}

          {/* Secondary */}
          {secondaryContent && (
            <div className="border-t border-slate-200 pt-6 mb-8">
              <p className="text-sm text-slate-500 mb-1">
                Secondary influence
              </p>
              <p className="text-slate-700">
                <strong>{secondaryContent.title}</strong> — subtly shaping your response.
              </p>
            </div>
          )}

          {/* Buddhi leadership */}
          <div className="bg-slate-50 rounded-3xl p-6 mb-10">
            <h3 className="font-serif text-lg text-slate-800 mb-2">
              Where growth happens
            </h3>
            <p className="text-slate-700">
              Growth does not mean suppressing Manas, Ahaṅkāra, or Citta.
              It means allowing <strong>Buddhi</strong> to gently lead —
              contextualising emotions, softening identity threats,
              and recognising patterns without being ruled by them.
            </p>
          </div>

          {/* CTA */}
          <div className="text-center">
            <button
              onClick={handleSaveAndSignup}
              className="px-10 py-4 rounded-3xl bg-gradient-to-r from-amber-500 to-rose-500 
                         text-white font-semibold text-lg shadow-lg hover:scale-105 transition"
            >
              Save my inner map & continue the journey
            </button>

            <p className="text-xs text-slate-500 mt-3">
              Optional · No diagnosis · Your data remains private
            </p>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
