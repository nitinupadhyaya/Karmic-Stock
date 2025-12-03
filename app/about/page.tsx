'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-16">
        {/* Top breadcrumb */}
        <div className="text-xs md:text-sm text-slate-500 flex justify-between">
          <span>The Relationships Lab</span>
          <span>Built in India · Indian Knowledge Systems + Modern Psychology</span>
        </div>

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_24px_80px_rgba(15,23,42,0.12)] border border-amber-100/70 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-20 w-64 h-64 bg-amber-200/25 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-24 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl" />
          <div className="relative z-10 space-y-6 text-center">
            <p className="inline-flex items-center px-5 py-2 rounded-full bg-emerald-50 text-emerald-800 text-xs md:text-sm font-semibold tracking-wide border border-emerald-100">
              4‑Week Breakup Recovery Lab
            </p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              About The Relationships Lab
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              A modern healing lab that brings together Indian Wisdom, CBT tools, and AI coaching
              to help users move through grief.
            </p>
          </div>
        </motion.section>

        {/* Story + founder */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-10 bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)] border border-amber-100/70"
        >
          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-slate-900 font-bold tracking-tight">
              Why this lab exists
            </h2>
            <p className="text-base md:text-lg text-slate-700 leading-relaxed">
              {/* your story copy here */}
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-serif text-xl md:text-2xl text-slate-900 font-bold tracking-tight">
              Who is behind it
            </h3>
            <p className="text-base md:text-lg text-slate-700 leading-relaxed">
              {/* founder background, credibility, lived experience */}
            </p>
          </div>
        </motion.section>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex px-8 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white rounded-3xl font-serif font-bold text-sm md:text-base shadow-2xl hover:shadow-3xl hover:scale-[1.03] transition"
          >
            Back to Recovery Lab
          </Link>
        </div>
      </div>
    </div>
  );
}
