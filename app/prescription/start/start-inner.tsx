'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PrescriptionState } from '@/app/_modules/prescription-engine/types';


export default function StartPrescriptionInner() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [allowContact, setAllowContact] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [agreed, setAgreed] = useState(false);
  
  // Sankalpa ritual states
  // Ritual states - ADD ritualComplete here
  const [showRitual, setShowRitual] = useState(false);
  const [ritualStep, setRitualStep] = useState<'sankalpa' | 'name' | 'releasing' | 'done'>('sankalpa');
  const [sankalpa, setSankalpa] = useState<string>('');
  const [relationshipName, setRelationshipName] = useState<string>('');
  const [ritualComplete, setRitualComplete] = useState(false);  // ✅ ADD THIS


  const router = useRouter();

  // ✅ EARLY ACCESS ENABLED BY DEFAULT (temporary)
  const isEarlyAccess = true;
  
  function handleContinue() {
  if (!name.trim() || !startDate || !agreed || !ritualComplete) return;  // ✅ ritualComplete check

  // ✅ Use localStorage + PrescriptionState shape (matches pay/page.tsx)
  localStorage.setItem(
    'activePrescription',  // ✅ Same key as pay/success!
    JSON.stringify({
      moduleId: 'heartbreak-recovery',  // ✅ Required!
      name: name.trim(),
      email: email.trim() || null,
      startDate,
      intention: sankalpa,  // ✅ Vow as intention
      ritualComplete: true,  // ✅ Matches pay check
      allowContact,
    } as PrescriptionState)  // ✅ Type-safe
  );

  console.log('Saved to localStorage, going to pay');  // ✅ Debug
  router.push('/prescription/pay');
}


  // NEW FUNCTIONS
function handleStartRitual() {
  setShowRitual(true);
  setRitualStep('sankalpa');
}

function handleChooseSankalpa(selected: string) {
  setSankalpa(selected);
  setRitualStep('name');
}

function handleStartRelease() {
  setRitualStep('releasing');
  setTimeout(() => {
    setRitualStep('done');
    setRitualComplete(true);
  }, 3000);
}


  const canContinue = Boolean(name.trim() && startDate && agreed && ritualComplete);
  const sankalpaOptions = [
    "I am worthy of love, respect, and peace in this new chapter.",
    "I am gently releasing this relationship and returning to myself.",
    "I choose to heal with patience, courage, and self-respect.",
    "I allow this pain to transform into clarity and growth."
  ];

  if (showRitual && ritualStep !== 'done') {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-amber-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 space-y-6">
        <button onClick={() => setShowRitual(false)} className="text-slate-400 hover:text-slate-600 mb-4">
          ← Back to form
        </button>

        <div className="text-center space-y-4">
          {ritualStep === 'sankalpa' ? (
            <>
              <div className="w-20 h-20 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🙏</span>
              </div>
              <h2 className="font-serif text-2xl text-slate-900">First, let us Commit to Healing. </h2>
              <p className="text-slate-600 text-sm">Choose a vow to yourself for healing.</p>
              <div className="space-y-3">
                {sankalpaOptions.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleChooseSankalpa(option)}
                    className="w-full p-4 text-left border border-slate-200 rounded-xl hover:border-rose-300 hover:bg-rose-50 transition"
                  >
                    "{option}"
                  </button>
                ))}
              </div>
              <input
                value={sankalpa}
                onChange={(e) => setSankalpa(e.target.value)}
                placeholder="My personal vow..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </>
          ) : ritualStep === 'name' ? (
            <>
              <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h2 className="font-serif text-2xl text-slate-900">Your vow: "{sankalpa}"</h2>
              <p className="text-slate-600">Now gently release what no longer serves you.</p>
              <div className="space-y-2">
                <label className="text-sm text-slate-700 block">Write their first name or "this relationship" (optional)</label>
                <div className="relative">
                  <input
                    value={relationshipName}
                    onChange={(e) => setRelationshipName(e.target.value)}  // ✅ Now works!
                    placeholder="e.g. Alex or 'this chapter'"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-300 pr-12"
                  />
                  {relationshipName && (
                    <button
                      type="button"
                      onClick={() => setRelationshipName('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      ×
                    </button>
                  )}
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleStartRelease}
                    className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition text-sm"
                  >
                    Skip → I'm ready
                  </button>
                  <button
                    onClick={handleStartRelease}
                    className="flex-1 py-3 px-4 rounded-xl bg-rose-500 text-white font-medium hover:bg-rose-600 transition text-sm"
                  >
                    Release
                  </button>
                </div>
                <p className="text-xs text-slate-500">This helps create closure. You can skip this.</p>
              </div>
            </>
          ) : ritualStep === 'releasing' ? (
            <>
              <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-5xl">✨</span>
              </div>
              <h2 className="font-serif text-3xl text-rose-300 text-center">Releasing...</h2>
              <div className="h-24 flex items-center justify-center mb-6">
                <div className="text-xl font-medium transition-all duration-1500 ease-out opacity-0 scale-75 translate-y-4">
                  {relationshipName || 'this chapter'}
                </div>
              </div>
              <div className="text-sm text-emerald-700 bg-emerald-50 p-4 rounded-xl">
                ✨ Complete. Your healing space is now clear.
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}


  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-amber-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 space-y-6">
        <h1 className="font-serif text-3xl text-slate-900 text-center">
          Before we begin
        </h1>

        {/*
        <p className="text-slate-600 text-center text-sm">
          This prescription will be personalised for you.
        </p>
        */}
        
        <div className="text-center text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg py-2">
          This prescription will be personalised for you.
        </div>

        {/* Early access banner 
        <div className="text-center text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg py-2">
          Early Access • Feedback Program
        </div>
        */}

        {ritualComplete && (
          <div className="text-center p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-2">
              <span className="text-xl">✅</span>
            </div>
            <p className="text-sm font-medium text-emerald-800">
              Sankalpa set. You're committed to healing.
            </p>
            <p className="text-xs text-emerald-700 mt-1">"{sankalpa}"</p>
          </div>
        )}

        {/* Name */}
        <div className="space-y-2">
          <label className="text-sm text-slate-700">
            Your name (as it should appear on the prescription)
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Krishna"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </div>

        {/* Start Date */}
        <div className="space-y-2">
          <label className="text-sm text-slate-700">
            When do you want to start the 7-day protocol?
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </div>

        {/* Email (optional) */}
        <div className="space-y-2">
          <label className="text-sm text-slate-700">
            Email (optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
          <p className="text-xs text-slate-500">
            We'll only use this to send your download and ask for brief feedback.
          </p>
        </div>

        {/* Consent */}
        <div className="flex items-start gap-3 text-xs text-slate-600 pt-1">
          <input
            type="checkbox"
            checked={allowContact}
            onChange={(e) => setAllowContact(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-rose-500 focus:ring-rose-400"
          />
          <span>
            I'm okay being contacted for feedback about this program.
          </span>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3 text-xs text-slate-600 pt-2">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-rose-500 focus:ring-rose-400"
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
        </div>

        <button
          onClick={ritualComplete ? handleContinue : handleStartRitual}
          disabled={!canContinue && ritualComplete}
          className="w-full py-3 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {ritualComplete ? 'Continue → Get Early Access' : 'Set My Healing Vow'}
        </button>

        <p className="text-xs text-slate-500 text-center">
          You're accessing this as part of our early feedback program. No payment
          will be collected.
        </p>
      </div>
    </div>
  );
}

