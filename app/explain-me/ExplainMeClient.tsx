'use client';

import { motion } from 'framer-motion';
import { ExplainMeForm } from '@/components/ExplainThisForm';

export default function ExplainMeClient() {
  return (
    <div className="max-w-3xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h1 className="font-serif text-4xl md:text-5xl text-slate-900 font-black mb-6">
          Explain-Me
        </h1>

        <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          When something feels heavy, tangled, or impossible to name —
          this is a space to slow it down and see it clearly.
        </p>
      </motion.div>

      {/* Preview */}
      <div className="bg-white/80 border border-slate-200 rounded-3xl p-8 mb-10 shadow-md">
        <h2 className="font-serif text-2xl font-semibold mb-4 text-slate-800">
          Sample Clarity Report (Preview)
        </h2>

        <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
          <p><strong>1. What you’re actually dealing with</strong><br />
            This situation is not just about the surface problem. It reflects competing
            pressures on security, responsibility, and emotional safety.
          </p>

          <p><strong>2. Why this feels heavy</strong><br />
            When uncertainty and emotional obligation overlap, the mind remains in
            a low-grade state of threat, draining clarity.
          </p>

          <p><strong>3. The repeating pattern</strong><br />
            A loop of responsibility → guilt → over-extension → resentment
            quietly sustains the confusion.
          </p>

          <p><strong>4. What clarity actually means here</strong><br />
            Not answers yet — but seeing which pressures belong to you,
            and which do not.
          </p>
        </div>

        <p className="text-xs text-slate-500 mt-4">
          This is a sample preview. Your report will be written specifically for your situation.
        </p>
      </div>

      {/* Submission Options */}
      <div className="bg-white/90 backdrop-blur-xl border border-slate-200/60 shadow-xl rounded-3xl p-8 md:p-10 space-y-8">

        <div>
          <h3 className="font-semibold text-lg mb-2 text-slate-800">
            Option 1: Write your situation
          </h3>
          <ExplainMeForm />
        </div>

        <div className="border-t pt-6">
          <h3 className="font-semibold text-lg mb-2 text-slate-800">
            Option 2: Leave a short voice note
          </h3>
          <p className="text-sm text-slate-600 mb-3">
            If writing feels difficult, you may send a 3–5 minute voice note on WhatsApp.
          </p>

          <a
            href="https://wa.me/919540964715"
            target="_blank"
            className="inline-block px-6 py-3 rounded-xl
                       bg-slate-800 text-white text-sm font-medium"
          >
            Send voice note on WhatsApp
          </a>

          <p className="text-xs text-slate-500 mt-2">
            Please include your email in the message. No live chat or calls.
          </p>
        </div>

        <p className="text-sm text-slate-500 text-center">
          Payment is requested only after you feel this process resonates with you.
        </p>
      </div>
    </div>
  );
}
