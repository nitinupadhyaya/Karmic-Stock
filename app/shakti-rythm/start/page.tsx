'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePrescriptionFlow } from '@/app/_modules/prescription-engine/usePrescriptionFlow';

export default function ShaktiRhythmStartPage() {
  const router = useRouter();
  const flow = usePrescriptionFlow('shakti-rhythm');

  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); // ← NEW: Optional email
  const [startDate, setStartDate] = useState('');

  // NEW: Checkbox states
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [allowContact, setAllowContact] = useState(false);

  // Ritual state (unchanged)
  const [showRitual, setShowRitual] = useState(false);
  const [ritualStep, setRitualStep] = useState<'intention' | 'release' | 'done'>('intention');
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
    // UPDATED: Validation + new fields
    if (!name.trim() || !startDate || !termsAgreed) return;

    flow.saveState({
      name: name.trim(),
      email: email.trim() || null,      // ← NEW: Optional email
      startDate,
      intention,
      notedAssumption: assumption || null,
      ritualComplete,
      allowContact,                     // ← NEW: Contact consent
      program: '3-day-shakti',
    });

    router.push('/shakti-rythm/pay');
  }

  /* ---------------- RITUAL MODAL (unchanged) ---------------- */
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
                    "{opt}"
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
                I'm willing to notice this
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ---------------- MAIN FORM (UPDATED) ---------------- */
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 space-y-6">
        <h1 className="font-serif text-3xl text-slate-900 text-center">
          Before we begin
        </h1>

        <p className="text-slate-600 text-center text-sm">
          This rhythm is most effective when you start with clarity and consent.
        </p>

        {ritualComplete && (
          <div className="text-center p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
            <div className="text-sm font-medium text-emerald-800">
              Intention set
            </div>
            <p className="text-xs text-emerald-700 mt-1">
              "{intention}"
            </p>
          </div>
        )}

        {/* UPDATED: Added email field */}
        <div className="space-y-2">
          <label className="text-sm text-slate-700">
            Your name <span className="text-rose-500">*</span>
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Arjun"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
            required
          />
        </div>

        {/* NEW: Optional email */}
        <div className="space-y-2">
          <label className="text-sm text-slate-700">
            Email (optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-700">
            When do you want to begin? <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-300"
            required
          />
        </div>

        {/* NEW: Terms checkbox (REQUIRED) */}
        <label className="flex items-start space-x-3 p-3 border border-slate-200 rounded-xl hover:border-amber-300 cursor-pointer group">
          <input
            type="checkbox"
            checked={termsAgreed}
            onChange={(e) => setTermsAgreed(e.target.checked)}
            className="mt-1 h-5 w-5 text-rose-500 focus:ring-rose-400 rounded border-slate-300"
            required
          />
          <div className="text-sm text-slate-700 leading-relaxed group-hover:text-slate-900">
            I agree to the <a href="/terms" target="_blank" className="text-rose-500 hover:underline font-medium">Terms & Conditions</a> and understand this is educational content, not medical/therapy advice.
          </div>
        </label>

        {/* NEW: Contact consent checkbox (OPTIONAL) */}
        <label className="flex items-start space-x-3 p-3 border border-slate-200 rounded-xl hover:border-rose-300 cursor-pointer group bg-rose-50/50">
          <input
            type="checkbox"
            checked={allowContact}
            onChange={(e) => setAllowContact(e.target.checked)}
            className="mt-1 h-5 w-5 text-rose-500 focus:ring-rose-400 rounded border-slate-300"
          />
          <div className="text-sm text-slate-700 leading-relaxed group-hover:text-slate-900">
            ✅ I consent to being contacted for support/follow-up (optional)
          </div>
        </label>

          <button
  onClick={ritualComplete ? handleContinue : handleStartRitual}
  disabled={!name.trim() || !startDate || !termsAgreed}
  className="w-full py-3 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
>
  {ritualComplete ? 'Continue → Payment' : 'Set My Intention'}
</button>

{/* Skip ritual: go directly to payment */}
<button
  type="button"
  onClick={handleContinue}
  className="mt-2 text-xs text-slate-500 hover:text-slate-700 underline"
>
  Skip ritual and continue to payment
</button>


      </div>
    </div>
  );
}

