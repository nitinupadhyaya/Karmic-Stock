'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShieldCheckIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';

export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-16">
        {/* Top breadcrumb */}
        <div className="text-xs md:text-sm text-slate-500 flex flex-col md:flex-row md:justify-between gap-2 md:gap-0">
          <span>The Relationships Lab</span>
          <span>Built in India · Indian Knowledge Systems + Modern Psychology</span>
        </div>

        {/* Hero Section */}
        <section className="py-20 lg:py-24 px-6 lg:px-12 bg-gradient-to-r from-emerald-50/50 via-white/80 to-amber-50/30">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16 lg:mb-20"
            >
              <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-emerald-200 px-6 py-3 rounded-full text-lg font-bold text-emerald-800 shadow-lg backdrop-blur-sm mb-6">
                <ShieldCheckIcon className="w-6 h-6 mr-3" />
                Terms of Service
              </div>
              <h1 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-slate-900 font-black tracking-tight mb-4">
                Service Agreement
              </h1>
              <p className="text-xl lg:text-2xl text-slate-700 font-medium leading-relaxed">
                Effective December 22, 2025. Simple rules for our emotional wellness journey together.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Eligibility & Use */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-white/90 backdrop-blur-xl border border-emerald-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <ShieldCheckIcon className="w-12 h-12 text-emerald-500 mx-auto mb-6" />
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Eligibility & Use</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• You must be 16 years or older to purchase paid products.</li>
                <li>• This service supports reflection and emotional regulation — not crisis intervention.</li>
                <li>• Content is for personal, non-commercial use only.</li>
                <li>• You agree not to copy, resell, scrape, or reverse-engineer any part of the platform or content.</li>
              </ul>
            </div>
          </motion.div>

          {/* Subscriptions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-white/90 backdrop-blur-xl border border-amber-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <ClockIcon className="w-12 h-12 text-amber-500 mx-auto mb-6" />
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Subscriptions</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• Payments are processed securely via Razorpay.</li>
                <li>• All products are digital and delivered immediately after payment.</li>
                <li>• Because access is instant, refunds are generally not provided. </li>
                <li>• If you experience a technical issue or accidental duplicate payment, email admin@therelationshipslab.com within 7 days.</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="group relative bg-white/90 backdrop-blur-xl border border-slate-300/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
>
  <div className="absolute inset-0 bg-gradient-to-br from-slate-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  <div className="relative z-10">
    <ShieldCheckIcon className="w-12 h-12 text-slate-500 mx-auto mb-6" />
    <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Cancellations & Refunds</h3>
    <ul className="text-sm text-slate-700 space-y-2">
      <li>• All programs and digital materials are delivered instantly after payment, so cancellations are generally not possible.</li>
      <li>• Refunds are only considered in the case of technical issues preventing access or accidental duplicate payments.</li>
      <li>• To request a refund or report a payment issue, email <strong>admin@therelationshipslab.com</strong> within 7 days of purchase.</li>
      <li>• We may ask for proof of payment or screenshots to verify your request.</li>
      <li>• Any approved refunds will be processed via the original payment method within 5–10 business days.</li>
    </ul>
  </div>
</motion.div>
          
        </div>

        {/* IP & Termination */}
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-white/90 backdrop-blur-xl border border-rose-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden lg:col-span-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Intellectual Property</h3>
                <p className="text-sm text-slate-700 mb-2">
                    All audio, text, exercises, and design elements are the intellectual property of
The Relationships Lab / Berries4Brain Pvt. Ltd.

You are granted a limited, personal license to use the content.
You may not distribute, reproduce, or publicly share it without written permission.

Your reflections and inputs remain yours.
We use them only to deliver the service and improve user experience.

                </p>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Termination</h3>
                <p className="text-sm text-slate-700">Cancel anytime. We may suspend for violations. Data deleted on closure (legal backups kept).</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Disclaimers & Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/90 backdrop-blur-xl border border-slate-100 shadow-2xl rounded-3xl p-10 text-center"
        >
          <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6">Disclaimers</h3>
          <p className="text-lg text-slate-700 mb-6 max-w-2xl mx-auto">
            This service is not therapy, medical care, or psychiatric treatment.

If you are experiencing severe distress, self-harm thoughts, or crisis,
please seek professional help immediately.

The Relationships Lab is not liable for decisions, outcomes, or actions taken
based on this content. Liability, if any, is limited to fees paid in the last 12 months.

          </p>
          <p className="text-sm text-slate-500 italic font-serif mb-8">
            By using our services, you agree to these terms. These terms are governed by the laws of India.
Jurisdiction: New Delhi, India.

          </p>
          <p className="text-sm text-slate-700 font-medium">
            Contact: admin@therelationshipslab.com | Berries4Brain Pvt. Ltd., New Delhi, India
          </p>
        </motion.div>

        {/* Back button */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex px-8 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white rounded-3xl font-serif font-bold text-sm md:text-base shadow-2xl hover:shadow-3xl hover:scale-[1.03] transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
