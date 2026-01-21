'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  CheckCircleIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline';
import { useState } from 'react';

/* ---------------- TYPES ---------------- */

type Result = {
  verdict: string;
  icon: string;
  antahkarna: string;
  tone: string;
  gita: string;
  blog: string;
  upsell: string;
};

type Phase = 'idle' | 'calculating' | 'result';

/* ---------------- CONSTANTS ---------------- */

const REPLY_SPEED = [
  { label: 'Days later', hint: 'Rare replies, long gaps' },
  { label: 'About a day', hint: 'Eventually responds' },
  { label: 'Half a day', hint: 'Somewhat consistent' },
  { label: 'Few hours', hint: 'Usually responsive' },
  { label: 'Within hours', hint: 'High priority' },
];

/* ---------------- COMPONENT ---------------- */

export default function SituationshipThermometer() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [showScoring, setShowScoring] = useState(false);

  /* Question state */
  const [replySpeed, setReplySpeed] = useState(2);
  const [daysSinceMeet, setDaysSinceMeet] = useState(14);
  const [plans, setPlans] = useState(false);
  const [intimacy, setIntimacy] = useState(false);

  /* ---------------- CALCULATION ---------------- */

  const calculateScore = () => {
    setPhase('calculating');

    const reply = replySpeed + 1;
    const plansScore = plans ? 2 : 1;
    const intimacyScore = intimacy ? 2 : 1;
    const meetPenalty =
      daysSinceMeet > 14 ? 2 : daysSinceMeet > 7 ? 1 : 0;

    const total = reply + plansScore + intimacyScore - meetPenalty;

    setTimeout(() => {
  setScore(total);

  if (total >= 8) {
    setResult({
      verdict: '🟢 Locked In',
      icon: '🌱',
      antahkarna: 'Manas and Buddhi are in sync',
      tone: 'This doesn’t feel confusing — effort and energy are matched.',
      gita: 'When intention is steady, action flows without anxiety.',
      blog: '/blog/Emotional-Clarity-Vedantic-Psychology',
      upsell: '/',
    });

  } else if (total >= 5) {
    setResult({
      verdict: '🟡 Benched / Breadcrumbed',
      icon: '🧩',
      antahkarna: 'Manas engaged, Buddhi asking for clarity',
      tone:
        'You might be getting just enough attention to stay hopeful, but not enough to feel secure.',
      gita:
        'Discernment begins when patterns are observed without self-blame.',
      blog: '/blog/Emotional-Clarity-Vedantic-Psychology',
      upsell: '/explain-me',
    });

  } else {
    setResult({
      verdict: '🔴 Fading / Soft-Ghosted',
      icon: '🍂',
      antahkarna: 'Manas over-invested, Buddhi tired',
      tone:
        'Your effort may not be landing. Less contact, longer gaps, quieter energy.',
      gita:
        'Letting go of misaligned action is also wisdom.',
      blog: '/blog/think-your-way-out',
      upsell: '/counselling',
    });
  }

  setPhase('result');
}, 900);


  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-rose-50">
      <div className="max-w-5xl mx-auto px-6 py-16 space-y-12">

        {/* HEADER */}
        <section className="text-center space-y-4">
          <div className="inline-flex items-center bg-emerald-100 px-6 py-2 rounded-full text-sm font-semibold text-emerald-800">
            <CheckCircleIcon className="w-5 h-5 mr-2" />
            Free 30-second clarity game
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-bold">
            Situationship Thermometer
          </h1>

          <h2 className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
              Answer 4 simple questions → Get your score + Gita wisdom + CBT reframe. 
              
          </h2>

          <p className="text-md md:text-base text-emerald-600 max-w-2xl mx-auto">
            100% Free 🟢 Instant Results 🟢 No-Signups.
          </p>


        </section>

        {/* QUESTIONS */}
        <section className="bg-white/80 rounded-3xl p-6 md:p-10 border shadow-sm space-y-10">

          {/* Q1 – SLIDER */}
          <div className="space-y-4">
            <label className="text-lg md:text-xl font-semibold text-slate-800">
              📱 How fast do they usually reply to your texts?
            </label>

            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={replySpeed}
              onChange={(e) => setReplySpeed(Number(e.target.value))}
              className="w-full h-3 rounded-full appearance-none cursor-pointer
                         bg-gradient-to-r from-rose-400 via-amber-400 to-emerald-400
                         accent-emerald-600"
            />

            <div className="flex justify-between text-xs text-slate-400">
              <span>Distant</span>
              <span>Very attentive</span>
            </div>

            <motion.div
              key={replySpeed}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center bg-emerald-50 text-emerald-700 
                         px-4 py-2 rounded-xl"
            >
              <strong>{REPLY_SPEED[replySpeed].label}</strong>
              <div className="text-xs">{REPLY_SPEED[replySpeed].hint}</div>
            </motion.div>
          </div>

          {/* Q2 */}
          <div className="space-y-2">
            <label className="text-lg md:text-xl font-semibold text-slate-800">
              📅 Days since you physically met face-to-face?
            </label>

            <input
              type="number"
              min={0}
              max={60}
              value={daysSinceMeet}
              onChange={(e) => setDaysSinceMeet(Number(e.target.value))}
              className="w-full px-4 py-3 border rounded-xl text-lg"
            />

            <div className="text-xs text-slate-500">
              💡 0 = today · 7 = last week · 30+ = about a month
            </div>
          </div>

          {/* Q3 */}
          <div className="space-y-2">
            <label className="flex gap-3">
              <input
                type="checkbox"
                checked={plans}
                onChange={(e) => setPlans(e.target.checked)}
                className="mt-1 w-5 h-5 accent-emerald-500"
              />
              <span className="text-lg font-semibold text-slate-800">
                📋 They make specific future plans with you
              </span>
            </label>

            <div className="text-xs text-slate-500 space-y-1 ml-8">
              <div>✅ YES: “Dinner Friday?”, “Movie next weekend?”</div>
              <div>❌ NO: “We should hang sometime”, “When I’m free”</div>
            </div>
          </div>

          {/* Q4 */}
          <div className="space-y-2">
            <label className="flex gap-3">
              <input
                type="checkbox"
                checked={intimacy}
                onChange={(e) => setIntimacy(e.target.checked)}
                className="mt-1 w-5 h-5 accent-rose-500"
              />
              <span className="text-lg font-semibold text-slate-800">
                🔥 Physical OR emotional intimacy exists
              </span>
            </label>

            <div className="text-xs text-slate-500 space-y-1 ml-8">
              <div>✅ YES: Physical touch, deep late-night talks</div>
              <div>❌ NO:  Surface chats only, Avoiding touch, Dismissing long conversations</div>
            </div>
          </div>

          {/* PLAY BUTTON */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={calculateScore}
            className="w-full bg-gradient-to-r from-emerald-500 to-rose-500 
                       text-white py-5 rounded-3xl font-serif font-semibold text-lg shadow-xl"
          >
            🎮 Play & Get My Reading
          </motion.button>
        </section>

        {/* CALCULATING */}
        <AnimatePresence>
          {phase === 'calculating' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-4"
            >
              <p className="italic text-slate-600">
                Reading the emotional temperature…
              </p>

              <div className="mx-auto w-12 h-40 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: '100%' }}
                  transition={{ duration: 0.9 }}
                  className="w-full bg-gradient-to-t from-rose-400 to-emerald-400"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* RESULT + COLLAPSIBLE SCORING */}
        <AnimatePresence>
          {phase === 'result' && result && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-emerald-50 to-rose-50 
                         rounded-3xl p-8 space-y-6 border shadow-lg"
            >
              <div className="text-center">
                <div className="text-5xl">{result.icon}</div>
                <h2 className="text-2xl font-serif font-bold">
                  {result.verdict}
                </h2>
                <p className="text-slate-500">{score}/10</p>
              </div>

              {/* COLLAPSIBLE */}
              <button
                onClick={() => setShowScoring(!showScoring)}
                className="w-full flex justify-between items-center 
                           bg-white/70 px-4 py-3 rounded-2xl border"
              >
                <span className="font-medium text-slate-700">
                  How this score was calculated
                </span>
                <ChevronDownIcon
                  className={`w-5 h-5 transition-transform ${
                    showScoring ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {showScoring && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="bg-white/80 rounded-2xl p-5 text-sm text-slate-600 space-y-3"
                  >
                    <div>📱 Reply speed reflects emotional availability</div>
                    <div>📋 Plans show intention and effort</div>
                    <div>🔥 Intimacy reflects engagement</div>
                    <div>⏰ Long gaps without meeting reduce momentum</div>

                    <p className="italic text-xs text-slate-500">
                      This is a reflective tool — not a diagnosis.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="italic text-emerald-700 text-center">
                “{result.tone}”
              </p>

                {/* Fixed: Consistent Size Gita + Module Buttons */}

<div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch pt-8 max-w-4xl mx-auto">
  
  {/* Gita Button - Fixed Height */}
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
    className="flex-1 min-h-[180px] group relative bg-gradient-to-r from-rose-500/10 to-rose-400/10 backdrop-blur-sm border-2 border-rose-200/50 hover:border-rose-300/80 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-rose-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
    <div className="relative z-10 text-center h-full flex flex-col justify-between">
      <div>
        <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-rose-400 to-rose-500 rounded-2xl flex items-center justify-center shadow-xl text-white">
          📖
        </div>
        <p className="italic text-rose-800 font-serif text-sm mb-4 font-medium leading-relaxed max-h-[60px] overflow-hidden">
          "{result.gita}"
        </p>
      </div>
      <Link
        href={result.blog}
        className="inline-flex items-center justify-center text-rose-700 font-semibold text-sm hover:text-rose-800 transition-colors pt-1 group-hover:translate-y-[-1px]"
      >
        Gita Lens Behind This
        <span className="ml-1">→</span>
      </Link>
    </div>
  </motion.div>

  {/* Module Button - Fixed Height */}
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
    className="flex-1 min-h-[180px] group relative bg-gradient-to-r from-emerald-500/10 to-emerald-400/10 backdrop-blur-sm border-2 border-emerald-200/50 hover:border-emerald-300/80 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
    <div className="relative z-10 text-center h-full flex flex-col justify-between">
      <div>
        <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl text-white">
          ✨
        </div>
        <Link
          href={result.upsell}
          className="block text-emerald-800 font-semibold text-sm hover:text-emerald-900 transition-colors pt-2 group-hover:translate-y-[-1px]"
        >
          Explore Our Module
          <span className="ml-1">→</span>
        </Link>
      </div>
      <p className="text-xs text-emerald-700 mt-4 opacity-90">
        Tailored for your score
      </p>
    </div>
  </motion.div>
</div>

            </motion.section>
          )}
        </AnimatePresence>
         {/* Share Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4 pt-12"
        >
          <p className="text-sm md:text-base text-slate-600 font-medium">Share this clarity with friends who need it! 😇</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/?text=🔥 My Situationship Score was X/10! Try yours in 30 secs: https://therelationshipslab.com/Situationship"
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-3xl font-semibold shadow-lg hover:shadow-xl transition-all text-base flex items-center gap-2"
            >
              💬 Share on WhatsApp
            </a>
            <button
              onClick={() => navigator.clipboard.writeText(window.location.href)}
              className="px-8 py-4 border-2 border-slate-300 hover:border-emerald-400 text-slate-700 hover:text-emerald-600 rounded-3xl font-semibold hover:bg-emerald-50 transition-all shadow-lg"
            >
              🔗 Copy Link
            </button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}


