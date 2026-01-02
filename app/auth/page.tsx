"use client";

import { useState } from "react";
import { browserClient } from "@/lib/supabase/browserClient";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AuthPage() {
  const supabase = browserClient;
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [celebration, setCelebration] = useState(false);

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
        emailRedirectTo: `${window.location.origin}/auth`,
      },
    });

    if (supabaseError) {
      setError(supabaseError.message);
    } else {
      setStep("otp");
      setMessage("We've sent a 6-digit code to your email.");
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
      return;
    }

    const userId = data?.user?.id;
    if (!userId) {
      setError("User not found after OTP verification.");
      return;
    }

    /* ----------------------------------
       ✅ EXISTING SANKALPA SAVE (UNCHANGED)
    ---------------------------------- */
    const pendingStr = localStorage.getItem("pendingSankalpa");
    if (pendingStr) {
      const pending = JSON.parse(pendingStr);

      const { error: insertError } = await supabase.from("sankalpas").insert([
        {
          user_id: userId,
          sankalpa: pending.sankalpa,
          name: pending.name,
          duration: pending.duration,
          start_date: pending.startDate,
          status: "active",
        },
      ]);

      if (insertError) {
        setError("Failed to save Sankalpa. Try again.");
        return;
      }

      localStorage.removeItem("pendingSankalpa");
    }

    /* ----------------------------------
       🔁 GENERIC RETURN REDIRECT
    ---------------------------------- */
    const returnTo = localStorage.getItem("auth:returnTo");
    if (returnTo) {
      localStorage.removeItem("auth:returnTo");
    }

    setCelebration(true);

    setTimeout(() => {
      router.replace(returnTo || "/sankalpa");
    }, 2000);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-teal-50 px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 relative">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Sign In to Continue
        </h1>

        {celebration && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-white bg-opacity-90 flex flex-col items-center justify-center rounded-2xl"
          >
            <p className="text-3xl text-amber-600 font-bold mb-3">
              ✨ You’re Signed In ✨
            </p>
            <p className="text-gray-700 text-center">
              Returning you to your journey…
            </p>
          </motion.div>
        )}

        {!celebration && (
          <>
            {step === "email" && (
              <form onSubmit={handleRequestOtp} className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-teal-400"
                />
                <button className="bg-teal-600 text-white rounded-xl py-3">
                  Send OTP
                </button>
              </form>
            )}

            {step === "otp" && (
              <form onSubmit={handleVerifyOtp} className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="6-digit code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border tracking-widest text-center"
                />
                <button className="bg-teal-600 text-white rounded-xl py-3">
                  Verify & Continue
                </button>
              </form>
            )}

            {message && <p className="mt-4 text-green-600 text-center">{message}</p>}
            {error && <p className="mt-4 text-red-600 text-center">{error}</p>}
          </>
        )}
      </div>
    </main>
  );
}

export const dynamic = "force-dynamic";

