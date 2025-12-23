'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function StartPrescriptionInner() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [allowContact, setAllowContact] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [agreed, setAgreed] = useState(false);

  const router = useRouter();

  // ✅ EARLY ACCESS ENABLED BY DEFAULT (temporary)
  const isEarlyAccess = true;

  function handleContinue() {
    if (!name.trim() || !startDate || !agreed) return;

    sessionStorage.setItem(
      'prescription_data',
      JSON.stringify({
        name: name.trim(),
        email: email.trim() || null,
        allowContact,
        startDate,
        accessMode: 'early',
      })
    );

    // ✅ Skip payment for now
    router.push('/prescription/success');
  }

  const canContinue = Boolean(name.trim() && startDate && agreed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-amber-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 space-y-6">
        <h1 className="font-serif text-3xl text-slate-900 text-center">
          Before we begin
        </h1>

        <p className="text-slate-600 text-center text-sm">
          This prescription will be personalised for you.
        </p>

        {/* Early access banner */}
        <div className="text-center text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg py-2">
          Early Access • Feedback Program
        </div>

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
            We’ll only use this to send your download and ask for brief feedback.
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
            I’m okay being contacted for feedback about this program.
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
          onClick={handleContinue}
          disabled={!canContinue}
          className="w-full py-3 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue → Get Early Access
        </button>

        <p className="text-xs text-slate-500 text-center">
          You’re accessing this as part of our early feedback program. No payment
          will be collected.
        </p>
      </div>
    </div>
  );
}
