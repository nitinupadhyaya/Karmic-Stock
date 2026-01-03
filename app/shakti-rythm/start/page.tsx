'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePrescriptionFlow } from '@/app/_modules/prescription-engine/usePrescriptionFlow';
import Link from 'next/link';

export default function ShaktiRhythmStartPage() {
  const router = useRouter();

  // 🔒 IMPORTANT: standardize module ID
  const flow = usePrescriptionFlow('shakti-rythm');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [startDate, setStartDate] = useState('');

  const [termsAgreed, setTermsAgreed] = useState(false);
  const [allowContact, setAllowContact] = useState(false);

  const [showRitual, setShowRitual] = useState(false);
  const [ritualStep, setRitualStep] =
    useState<'intention' | 'release' | 'done'>('intention');

  const [intention, setIntention] = useState('');
  const [assumption, setAssumption] = useState('');
  const [ritualComplete, setRitualComplete] = useState(false);

  const intentionOptions = [
    'I commit to listening without fixing.',
    'I am open to understanding before reacting.',
    'I choose steadiness over defensiveness.',
    'I am willing to pause my assumptions.',
  ];

  function handleStartRitual() {
    setShowRitual(true);
    setRitualStep('intention');
  }

  function handleChooseIntention(value: string) {
    setIntention(value);
    setRitualStep('release');
  }

  function handleCompleteRitual() {
    setRitualStep('done');
    setRitualComplete(true);
    setShowRitual(false);
  }

  function handleContinue() {
  if (!name.trim() || !startDate || !termsAgreed) return;

  flow.saveState({
    name: name.trim(),
    email: email.trim() || null,
    startDate,
    intention,
    notedAssumption: assumption || null,
    ritualComplete,
    allowContact,
    program: '3-day-shakti',
  });

  router.push('/shakti-rythm/pay');
}


  /* ---------------- RITUAL MODAL ---------------- */

  if (showRitual && ritualStep !== 'done') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 space-y-6">
          <button
            onClick={() => setShowRitual(false)}
            className="text-slate-400 hover:text-slate-600 text-sm"
          >
            ← Back
          </button>

          {ritualStep === 'intention' && (
            <div className="space-y-5">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto">
                  <span className="text-2xl">🧭</span>
                </div>
                <h2 className="font-serif text-2xl text-slate-900">
                  Set an intention
                </h2>
                <p className="text-sm text-slate-600">
                  This rhythm works when attention is steady and curious.
                </p>
              </div>

              <div className="space-y-3">
                {intentionOptions.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleChooseIntention(opt)}
                    className="w-full p-4 text-left border border-slate-200 rounded-xl hover:border-amber-300 hover:bg-amber-50 transition"
                  >
                    “{opt}”
                  </button>
                ))}
              </div>

              <input
                value={intention}
                onChange={(e) => setIntention(e.target.value)}
                placeholder="Or write your own intention…"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
            </div>
          )}

          {ritualStep === 'release' && (
            <div className="space-y-5">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto">
                  <span className="text-2xl">⏸️</span>
                </div>
                <h2 className="font-serif text-2xl text-slate-900">
                  What do you tend to assume?
                </h2>
                <p className="text-sm text-slate-600">
                  This is optional. Naming it helps you notice it later.
                </p>
              </div>

              <input
                value={assumption}
                onChange={(e) => setAssumption(e.target.value)}
                placeholder="e.g. 'She's attacking me'"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-300"
              />

              <button
                onClick={handleCompleteRitual}
                className="w-full py-3 rounded-xl bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition"
              >
                I’m willing to notice this
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ---------------- MAIN FORM ---------------- */

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 space-y-6">
        
        <div className="text-center space-y-3">
  <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-100 flex items-center justify-center shadow-sm">
    <span className="text-2xl">🌸</span>
  </div>

  <h1 className="font-serif text-3xl text-slate-900">
    Before we begin
  </h1>

  <p className="text-slate-600 text-sm leading-relaxed max-w-xs mx-auto">
    A few small details help this rhythm land with steadiness and care.
  </p>
</div>


        {ritualComplete && (
          <div className="text-center p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
            <div className="text-sm font-medium text-emerald-800">
              Intention set
            </div>
            <p className="text-xs text-emerald-700 mt-1">
              “{intention}”
            </p>
          </div>
        )}

       <div className="space-y-4 bg-slate-50/60 border border-slate-200 rounded-2xl p-5">
        <div className="space-y-2">
          <label className="text-sm text-slate-700">
            Your name <span className="text-rose-500">*</span>
          </label>
          <input
            value={name}
            placeholder="e.g. Krishna"
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-700">Email (optional)</label>
          <input
            type="email"
            value={email}
            placeholder="you@example.com"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-700">
            Start date <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>
        </div>

        <label className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition">

          <input
            type="checkbox"
            checked={termsAgreed}
            onChange={(e) => setTermsAgreed(e.target.checked)}
            className="mt-1"
          />
           <span>
            I have read and agree to the{' '}
            <Link href="/terms" target="_blank" className="underline text-rose-600">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" target="_blank" className="underline text-rose-600">
              Privacy Policy
            </Link>.
          </span>
        </label>

        <label className="flex items-start gap-3 p-4 rounded-2xl border border-rose-200 bg-rose-50/60">

          <input
            type="checkbox"
            checked={allowContact}
            onChange={(e) => setAllowContact(e.target.checked)}
            className="mt-1"
          />
          <span className="text-sm text-slate-700 leading-relaxed">
            I consent to optional follow-up that supports my learning journey
          </span>

        </label>

        <button
          onClick={ritualComplete ? handleContinue : handleStartRitual}
          disabled={!name.trim() || !startDate || !termsAgreed}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500
text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.01]
transition disabled:opacity-50 disabled:hover:scale-100"
        >
          {ritualComplete ? 'Continue → Payment' : 'Set My Intention'}
        </button>
        <p className="text-center text-xs text-slate-500">
          You won’t be charged until the next step
        </p>

        <button
         type="button"
         onClick={handleContinue}
         className="text-xs text-slate-400 hover:text-slate-600 underline transition text-center"
        >
          I’ll reflect later — continue
        </button>

      </div>
    </div>
  );
}
