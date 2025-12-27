'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  CheckCircleIcon,
  PhoneIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';

export default function CounsellingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-14">

        {/* Top breadcrumb */}
        <div className="text-xs md:text-sm text-slate-500 flex flex-col md:flex-row md:justify-between gap-2">
          <span>The Relationships Lab</span>
          <span>Indian Knowledge Systems + Modern Psychology</span>
        </div>

        {/* Hero */}
        <section className="space-y-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-emerald-200 px-6 py-2.5 rounded-full text-sm font-semibold text-emerald-800 shadow-md mb-4">
              <CheckCircleIcon className="w-5 h-5 mr-2" />
              Private · One-on-One · By Conversation
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
              1-1 Emotional Clarity Sessions
            </h1>
            <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              For moments when you feel emotionally tangled, stuck in thought loops,
              or unsure how to move forward — and you want calm, grounded clarity
              without being judged, analysed, or rushed.
            </p>
          </motion.div>
        </section>

        {/* What this is / isn’t */}
        <section className="grid md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white/90 backdrop-blur-xl border border-emerald-100/70
                       rounded-3xl p-8 shadow-md"
          >
            <h2 className="font-serif text-xl text-emerald-700 mb-4">
              What these sessions offer
            </h2>
            <ul className="text-sm text-slate-600 space-y-3 leading-relaxed">
              <li>• A calm, confidential space to speak freely</li>
              <li>• Reflective listening and emotional clarity</li>
              <li>• Gentle psychological and philosophical framing</li>
              <li>• Help articulating thoughts, feelings, and decisions</li>
            </ul>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white/90 backdrop-blur-xl border border-rose-100/70
                       rounded-3xl p-8 shadow-md"
          >
            <h2 className="font-serif text-xl text-rose-700 mb-4">
              What this is not
            </h2>
            <ul className="text-sm text-slate-600 space-y-3 leading-relaxed">
              <li>• Not psychiatric treatment</li>
              <li>• Not crisis intervention</li>
              {/*<li>• </li>
              <li>• Not a replacement for professional mental health care</li>*/}
            </ul>
          </motion.div>
        </section>

        {/* Booking via WhatsApp */}
        <section className="py-12 px-6 bg-gradient-to-r from-emerald-50/60 via-white/80 to-amber-50/40
                            rounded-3xl border border-emerald-100/60 shadow-sm text-center space-y-6">

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl text-slate-900 mb-2">
              How to begin
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              We start with a simple WhatsApp conversation to understand what you’re going through
              and whether a session would be helpful for you.
            </p>
          </motion.div>

          <motion.a
            whileHover={{ scale: 1.03 }}
            href="https://wa.me/919540964715?text=Hello%2C%20I%20came%20across%20The%20Relationships%20Lab%20and%20would%20like%20to%20understand%20whether%20a%201-1%20session%20might%20be%20right%20for%20me."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4
                       bg-green-500 hover:bg-green-600 text-white
                       rounded-2xl font-semibold text-lg shadow-lg transition"
          >
            <PhoneIcon className="w-5 h-5 mr-2" />
            Message on WhatsApp
          </motion.a>

          <p className="text-xs text-slate-500">
            Typical response time: within 24 hours
          </p>
        </section>

        {/* Safety note */}
        <section className="flex items-start gap-3 max-w-3xl mx-auto text-xs text-slate-600 bg-white/70
                            border border-slate-200 rounded-2xl p-4">
          <ExclamationTriangleIcon className="w-5 h-5 text-amber-600 mt-0.5" />
          <p>
            If you are experiencing severe distress, self-harm thoughts,
            or an immediate mental health crisis, please reach out to local emergency services
            or a licensed mental health professional.
          </p>
        </section>

        {/* Back */}
        <div className="text-center pt-6">
          <Link
            href="/"
            className="inline-flex px-8 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 
            text-white rounded-3xl font-serif font-semibold text-sm shadow-lg 
            hover:shadow-xl hover:scale-[1.03] transition"
          >
            Back to The Relationships Lab
          </Link>
        </div>

      </div>
    </div>
  );
}
