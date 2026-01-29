'use client';

import { motion } from 'framer-motion';
import { ShieldCheckIcon, PencilSquareIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { browserClient } from '@/lib/supabase/browserClient';

export default function InformedConsent() {
  //const supabase = createClient();

  const [fullName, setFullName] = useState('');
  const [place, setPlace] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const consentVersion = 'v1.0';

  async function handleSubmit() {
    if (!fullName) return alert('Please enter your full name.');

    setSubmitting(true);

    await browserClient.from('user_consents').insert({
  full_name: fullName,
  place,
  consent_version: consentVersion,
});
    setSubmitted(true);
    setSubmitting(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/40 via-white to-amber-50/30">
      <div className="max-w-4xl mx-auto px-6 py-20 space-y-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center bg-emerald-100 px-6 py-3 rounded-full font-bold text-emerald-800 mb-6">
            <ShieldCheckIcon className="w-6 h-6 mr-2" />
            Informed Consent
          </div>
          <h1 className="font-serif text-3xl lg:text-4xl font-black text-slate-900">
            Counseling & Self-Help Services
          </h1>
          <p className="mt-4 text-slate-600 text-lg">
            The Relationships Lab · Berres4Brain Pvt. Ltd.
          </p>
        </motion.div>

        {/* Consent Content */}
        <section className="space-y-10 text-slate-700 text-sm leading-relaxed">

          <div>
            <h2 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Purpose of Services
            </h2>
            <p>
              The Relationships Lab provides professional counseling and guided
              self-help modules to support emotional wellbeing, self-awareness,
              and healthier relationships. These services are supportive and
              educational in nature and are not a substitute for emergency or
              psychiatric care.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Professional Counseling
            </h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>Sessions may occur via text, audio, or video.</li>
              <li>Fees are mutually agreed and paid in advance.</li>
              <li>Same-day cancellation: 50% fee · No-show: 100% fee.</li>
              <li>Services may be paused or terminated if policies are violated or care needs change.</li>
              <li>You may be referred to other professionals or emergency services if required.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Confidentiality
            </h2>
            <p>
              All sessions and shared information are kept confidential, except
              when disclosure is required by law or there is risk of serious harm
              to yourself or others. Anonymous case discussions may be used for
              professional supervision and learning.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Acknowledgement
            </h2>
            <p>
              Outcomes vary based on personal effort and engagement. The
              Relationships Lab and its professionals are not responsible for
              decisions made by users during or after sessions.
            </p>
          </div>

        </section>

        {/* Digital Signature */}
        <section className="bg-white border border-emerald-100 rounded-3xl shadow-xl p-8 space-y-6">
          <div className="flex items-center gap-3">
            <PencilSquareIcon className="w-6 h-6 text-emerald-600" />
            <h3 className="font-serif text-xl font-bold text-slate-900">
              Digital Consent & Signature
            </h3>
          </div>

          {!submitted ? (
            <>
              <input
                type="text"
                placeholder="Full Legal Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
              />

              <input
                type="text"
                placeholder="Place (City, Country)"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
              />

              <p className="text-xs text-slate-500">
                By clicking “I Agree”, you confirm that this constitutes your
                digital signature and informed consent.
              </p>

              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-2xl font-bold hover:scale-[1.02] transition"
              >
                {submitting ? 'Saving...' : 'I Agree & Give Consent'}
              </button>
            </>
          ) : (
            <div className="text-center text-emerald-700 font-semibold">
              Thank you. Your consent has been recorded.
            </div>
          )}
        </section>

      </div>
    </div>
  );
}