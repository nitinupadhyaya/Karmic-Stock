'use client';

import { useState } from 'react';
import { browserClient } from '@/lib/supabase/browserClient';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function AuthPage() {
  const supabase = browserClient;
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [celebration, setCelebration] = useState(false);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!email) {
      setError('Please enter a valid email.');
      return;
    }

    const { error: supabaseError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: `${window.location.origin}/auth`,
      },
    });

    if (supabaseError) {
      setError(supabaseError.message);
    } else {
      setStep('otp');
      setMessage('We’ve sent a 6-digit code to your email.');
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!otp) {
      setError('Please enter the code from your email.');
      return;
    }

    const { data, error: supabaseError } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: 'email',
    });

    if (supabaseError) {
      setError(supabaseError.message);
      return;
    }

    const userId = data?.user?.id;
    if (!userId) {
      setError('User not found after verification.');
      return;
    }

    /* ----------------------------------
       SAVE ANY PENDING CONTEXT (OPTIONAL)
    -----------------------------------*/

    // Sankalpa flow (existing)
    const pendingSankalpaStr = localStorage.getItem('pendingSankalpa');
    if (pendingSankalpaStr) {
      const pending = JSON.parse(pendingSankalpaStr);

      await supabase.from('sankalpas').insert([
        {
          user_id: userId,
          sankalpa: pending.sankalpa,
          name: pending.name,
          duration: pending.duration,
          start_date: pending.startDate,
          status: 'active',
        },
      ]);

      localStorage.removeItem('pendingSankalpa');
    }

    // Antahkarana result (future persistence hook)
    const pendingAntahkarana = localStorage.getItem('pendingAntahkaranaResult');
    if (pendingAntahkarana) {
      // 🔒 For now we only preserve it
      // Later you can persist to Supabase here
      console.log('Antahkarana state preserved');
    }

    /* ----------------------------------
       CELEBRATE + REDIRECT
    -----------------------------------*/

    setCelebration(true);

    const redirectPath =
      localStorage.getItem('postAuthRedirect') || '/sankalpa';

    // Clean up redirect key
    localStorage.removeItem('postAuthRedirect');

    setTimeout(() => {
      router.push(redirectPath);
    }, 2200);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-amber-50 px-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 relative">

        <h1 className="text-3xl font-serif text-gray-900 mb-6 text-center">
          Continue your journey
        </h1>

        {celebration && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-white/90 backdrop-blur
                       flex flex-col items-center justify-center rounded-3xl"
          >
            <p className="text-3xl mb-2">✨</p>
            <p className="text-xl font-semibold text-amber-700 mb-1">
              You’re signed in
            </p>
            <p className="text-slate-600 text-sm">
              Taking you back to your inner map…
            </p>
          </motion.div>
        )}

        {!celebration && (
          <>
            {step === 'email' && (
              <form onSubmit={handleRequestOtp} className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300
                             focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="submit"
                  className="bg-amber-600 text-white rounded-xl py-3
                             hover:bg-amber-700 transition"
                >
                  Send code
                </button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300
                             tracking-widest text-center
                             focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="submit"
                  className="bg-amber-600 text-white rounded-xl py-3
                             hover:bg-amber-700 transition"
                >
                  Verify & continue
                </button>
              </form>
            )}

            {message && (
              <p className="mt-4 text-green-600 text-center text-sm">
                {message}
              </p>
            )}
            {error && (
              <p className="mt-4 text-red-600 text-center text-sm">
                {error}
              </p>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export const dynamic = 'force-dynamic';

