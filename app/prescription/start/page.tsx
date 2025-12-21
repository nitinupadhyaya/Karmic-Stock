'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function StartPrescriptionPage() {
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const router = useRouter();

  function handleContinue() {
    if (!name.trim() || !startDate) return;

    // store temporarily (later replace with DB / session)
    sessionStorage.setItem(
      'prescription_data',
      JSON.stringify({ name: name.trim(), startDate })
    );

    router.push('/prescription/pay');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-amber-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 space-y-6">
        <h1 className="font-serif text-3xl text-slate-900 text-center">
          Before we begin
        </h1>

        <p className="text-slate-600 text-center text-sm">
          This prescription will be personalised for you.
        </p>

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

        <button
          onClick={handleContinue}
          disabled={!name.trim() || !startDate}
          className="w-full py-3 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 transition disabled:opacity-50"
        >
          Continue to Payment →
        </button>

        <p className="text-xs text-slate-500 text-center">
          You’ll receive a personalised PDF and audio links after payment.
        </p>
      </div>
    </div>
  );
}
