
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
    <div className="min-h-screen bg-[#FBF8F0] text-neutral-800">
      <div className="mx-auto max-w-5xl space-y-16 px-6 py-16 lg:px-8 lg:py-24">

        {/* Top breadcrumb */}
        <div className="flex flex-col gap-2 text-xs text-[#77775E] md:flex-row md:justify-between md:text-sm">
          <span className="tracking-wide">The Relationships Lab</span>
          <span className="text-neutral-500">
            Indian Knowledge Systems + Modern Psychology
          </span>
        </div>

        {/* Hero */}
        <section className="space-y-7 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-4 inline-flex items-center rounded-full border border-[#A5A88A]/50 bg-[#A5A88A]/15 px-6 py-2.5 text-sm font-medium text-[#686B50]">
              <CheckCircleIcon className="mr-2 h-5 w-5" />
              Private · One-on-One · By Conversation
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="mb-5 font-serif text-3xl font-normal leading-tight text-[#77775E] md:text-5xl">
              1-1 Emotional Clarity Sessions
            </h1>

            <div className="mx-auto mb-6 h-px w-16 bg-[#D98273]" />

            <p className="mx-auto max-w-2xl text-sm leading-8 text-neutral-600 md:text-base">
              For moments when you feel emotionally tangled, stuck in thought
              loops, or unsure how to move forward — and you want calm, grounded
              clarity without being judged, analysed, or rushed.
            </p>
          </motion.div>
        </section>

        {/* What this is / isn't */}
        <section className="grid gap-7 md:grid-cols-2">

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-[#A5A88A]/40 bg-white/65 p-8 shadow-sm backdrop-blur-sm"
          >
            <h2 className="mb-5 font-serif text-xl font-normal text-[#77775E]">
              What these sessions offer
            </h2>

            <ul className="space-y-4 text-sm leading-relaxed text-neutral-600">
              <li className="flex gap-3">
                <span className="text-[#A5A88A]">✦</span>
                A calm, confidential space to speak freely
              </li>
              <li className="flex gap-3">
                <span className="text-[#A5A88A]">✦</span>
                Reflective listening and emotional clarity
              </li>
              <li className="flex gap-3">
                <span className="text-[#A5A88A]">✦</span>
                Gentle psychological and philosophical framing
              </li>
              <li className="flex gap-3">
                <span className="text-[#A5A88A]">✦</span>
                Help articulating thoughts, feelings, and decisions
              </li>
            </ul>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-[#D98273]/35 bg-white/65 p-8 shadow-sm backdrop-blur-sm"
          >
            <h2 className="mb-5 font-serif text-xl font-normal text-[#D98273]">
              What this is not
            </h2>

            <ul className="space-y-4 text-sm leading-relaxed text-neutral-600">
              <li className="flex gap-3">
                <span className="text-[#D98273]">—</span>
                Not psychiatric treatment
              </li>
              <li className="flex gap-3">
                <span className="text-[#D98273]">—</span>
                Not crisis intervention
              </li>
            </ul>
          </motion.div>

        </section>

        {/* Booking via WhatsApp */}
        <section className="space-y-7 rounded-3xl border border-[#A5A88A]/35 bg-[#F4F0E5] px-6 py-14 text-center md:px-12">

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#A5A88A]">
              Taking the first step
            </p>

            <h2 className="mb-4 font-serif text-2xl font-normal text-[#77775E] md:text-3xl">
              How to begin
            </h2>

            <p className="mx-auto max-w-xl text-sm leading-7 text-neutral-600">
              We start with a simple WhatsApp conversation to understand what
              you’re going through and whether a session would be helpful for you.
            </p>
          </motion.div>

          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="https://wa.me/919540964715?text=Hello%2C%20I%20came%20across%20The%20Relationships%20Lab%20and%20would%20like%20to%20understand%20whether%20a%201-1%20session%20might%20be%20right%20for%20me."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#77775E] px-8 py-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#65664F]"
          >
            <PhoneIcon className="mr-2 h-5 w-5" />
            Message on WhatsApp
          </motion.a>

          <p className="text-xs text-neutral-500">
            Typical response time: within 24 hours
          </p>
        </section>

        {/* Safety note */}
        <section className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-[#D98273]/25 bg-[#D98273]/[0.07] p-5 text-xs leading-6 text-neutral-600">
          <ExclamationTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#D98273]" />
          <p>
            If you are experiencing severe distress, self-harm thoughts,
            or an immediate mental health crisis, please reach out to local
            emergency services or a licensed mental health professional.
          </p>
        </section>

        {/* Back */}
        <div className="pt-2 text-center">
          <Link
            href="/"
            className="inline-flex rounded-full border border-[#77775E]/40 px-8 py-3 text-sm font-medium text-[#77775E] transition hover:border-[#D98273] hover:bg-[#D98273]/10 hover:text-[#B96D60]"
          >
            ← Back to The Relationships Lab
          </Link>
        </div>

      </div>
    </div>
  );
}
