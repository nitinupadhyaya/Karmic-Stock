'use client';

import { useState } from "react";
//import { createClient } from '@supabase/supabase-js';  // ✅ CORRECT import
//import { createServerClient } from '@/lib/supabase/serverClient';
import { browserClient } from "@/lib/supabase/browserClient";


import { useRouter } from "next/navigation";

export default function AuthPage() {
  const supabase = browserClient;
  // ✅ createClient, NOT createBrowserClient
  //  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  //  process.env.SUPABASE_ANON_KEY!
  //);
  
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!email) {
      setError("Please enter a valid email.");
      return;
    }

    const { error: supabaseError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (supabaseError) {
      setError(supabaseError.message);
    } else {
      setStep("otp");
      setMessage("We've sent a 6-digit code to your email. Enter it below.");
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!otp) {
      setError("Please enter the code from your email.");
      return;
    }

    const { data, error: supabaseError } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "email",
    });

    if (supabaseError) {
      setError(supabaseError.message);
    } else if (data?.session) {
      router.push("/dashboard");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-teal-50 px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Sign In to Your Program
        </h1>

        {step === "email" && (
          <form onSubmit={handleRequestOtp} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <button type="submit" className="bg-teal-600 text-white rounded-xl py-3 hover:bg-teal-700">
              Send OTP
            </button>
          </form>
        )}

        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter 6-digit code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-400 tracking-widest text-center"
            />
            <button type="submit" className="bg-teal-600 text-white rounded-xl py-3 hover:bg-teal-700">
              Verify & Start Program
            </button>
          </form>
        )}

        {message && <p className="mt-4 text-green-600 text-center font-medium">{message}</p>}
        {error && <p className="mt-4 text-red-600 text-center font-medium">{error}</p>}
      </div>
    </main>
  );
}

export const dynamic = 'force-dynamic';
