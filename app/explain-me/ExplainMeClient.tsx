'use client';

import { motion } from 'framer-motion';
import { ExplainMeForm } from '@/components/ExplainThisForm';

export default function ExplainMeClient() {
  return (
    <div className="max-w-3xl mx-auto from-white via-rose-50/60 to-indigo-50/40">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
       <h1 className="font-serif text-4xl md:text-5xl text-slate-900 font-black mb-6">
  Clarity Report
</h1>

<p className="text-md text-rose-500 leading-relaxed max-w-3xl mx-auto">
  That FOMO keeping you up at 2 AM? Or dealing with a toxic partner or boss?<br />
  Overthinking every text? Feeling stuck in the scroll? <br />
  Or maybe you're asking deeper questions—what's my <strong>Dharma</strong>, my purpose, why this heaviness now? <br /><br />
  <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-100">
    No matter your age or stage, this is your space to slow down, untangle, and see clearly.
  </span>  
</p>


      </motion.div>

      {/* Preview */}
      <div className="bg-white/80 border border-slate-200 rounded-3xl p-8 mb-10 shadow-md">
        
        <h2 className="font-serif text-2xl font-semibold mb-4 text-slate-800">
  What Your Full Report Looks Like
</h2>

<div className="space-y-4 text-sm text-slate-700 leading-relaxed">
  <p><strong>1. The real issue (not just surface stuff)</strong><br />
    Cuts through the noise to show what's <em>actually</em> weighing on you.
  </p>

  <p><strong>2. Why it feels so heavy</strong><br />
    Explains the emotional + mental drain in simple terms.
  </p>

  <p><strong>3. Your hidden pattern</strong><br />
    Spots the quiet loop keeping you stuck (like guilt → over-giving → resentment).
  </p>

  <p><strong>4. True clarity</strong><br />
    Helps you see what’s yours to carry, what’s not. 
    (The real freedom step.)
  </p>
</div>

<p className="text-xs text-slate-500 mt-4 bg-amber-50 p-3 rounded-lg border border-amber-100">
  ✨ This is a preview. Yours will be written just for <em>your</em> situation.
</p>

<div className="mt-6 text-center">
  <a
    href="/Sample-Clarity-Report.pdf"
    target="_blank"
    className="
      inline-flex items-center gap-2
      px-6 py-3
      rounded-2xl
      bg-gradient-to-r from-rose-100 via-amber-100 to-indigo-100
      text-slate-800 text-sm font-medium
      border border-rose-100
      shadow-sm
      hover:shadow-md
      transition
    "
  >
    📄 View a Sample Clarity Report
  </a>

  <p className="text-xs text-slate-500 mt-2">
    An anonymised example to show structure and depth
  </p>
</div>



      </div>

      {/* Submission Options */}
      <div className="bg-white/90 backdrop-blur-xl border border-slate-200/60 shadow-xl rounded-3xl p-8 md:p-10 space-y-8">

        <div>
          <h3 className="font-semibold text-lg mb-2 text-slate-800">
            Write your situation
          </h3>
          <ExplainMeForm />
        </div>
       {/*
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
        */}
        {/*  
        <p className="text-sm text-slate-500 text-center">
          Payment is requested only after you feel this process resonates with you.
        </p>
        */}
      </div>
       
    </div>
  );
}
