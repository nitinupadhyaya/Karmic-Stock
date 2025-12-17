'use client';

import { motion } from 'framer-motion';
import { ExplainThisForm } from '@/components/ExplainThisForm';

export default function ExplainThisForMePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50/40 via-white to-amber-50/30 px-6 py-20">
      <div className="max-w-3xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-serif text-4xl md:text-5xl text-slate-900 font-black mb-6">
            Explain This For Me
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            When a conversation feels emotionally risky,
            having the right words matters.
            <br />
            This service helps you express your situation
            clearly and respectfully.
          </p>
        </motion.div>

        <div className="bg-white/90 backdrop-blur-xl border border-slate-200/60 shadow-xl rounded-3xl p-8 md:p-10">
          <p className="text-sm text-slate-500 mb-6">
            This service provides wording assistance only.
            It does not offer counseling, therapy, or professional advice.
          </p>
          <a
        href="https://rzp.io/rzp/2kDeJEIq"
        target="_blank"
        className="block mt-10 text-center px-6 py-4 rounded-2xl
                   bg-gradient-to-r from-rose-500 to-pink-500 text-white"
      >
        Pay ₹199 to continue
      </a>
          {/*<ExplainThisForm />*/}
        </div>
      </div>
    </main>
  );
}
