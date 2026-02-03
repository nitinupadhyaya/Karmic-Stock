'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircleIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-12">

        {/* Top breadcrumb */}
        <div className="text-xs md:text-sm text-slate-500 flex flex-col md:flex-row md:justify-between gap-2 md:gap-0">
          <span>The Relationships Lab</span>
          <span>Built in India · Indian Knowledge Systems + Modern Psychology</span>
        </div>

        {/* Hero section */}
        <section className="space-y-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-emerald-200 px-6 py-2.5 rounded-full text-sm font-semibold text-emerald-800 shadow-md backdrop-blur-sm mb-4">
              <CheckCircleIcon className="w-5 h-5 mr-2" />
              Looking forward to hearing from you
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-3">
              Get in touch with The Relationships Lab
            </h1>
            <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
              Reach out for exploring corporate partnerships or for any questions and feedback. 
              You can contact the team over WhatsApp or email—whatever feels easier.
            </p>
          </motion.div>
        </section>

        {/* Contact options */}
        <section className="py-12 lg:py-16 px-4 lg:px-8 bg-gradient-to-r from-emerald-50/50 via-white/80 to-amber-50/30 rounded-3xl border border-emerald-100/60 shadow-sm">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {/* WhatsApp / Phone */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-emerald-100/70 shadow-lg hover:shadow-2xl rounded-2xl p-6 md:p-8 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl text-white">
                  <PhoneIcon className="w-7 h-7" />
                </div>
                <h2 className="text-lg md:text-xl font-serif font-semibold text-slate-900">
                  WhatsApp or Call
                </h2>
                <p className="text-xs md:text-sm text-slate-600">
                  Quick questions, clarifications, or a human check-in.
                </p>
                <a
                  href="https://wa.me/919540964715"
                  className="mt-1 inline-flex items-center text-emerald-700 font-medium text-sm md:text-base hover:text-emerald-800 underline-offset-4 hover:underline"
                >
                  +91 95409 64715
                </a>
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-amber-100/70 shadow-lg hover:shadow-2xl rounded-2xl p-6 md:p-8 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl text-white">
                  <EnvelopeIcon className="w-7 h-7" />
                </div>
                <h2 className="text-lg md:text-xl font-serif font-semibold text-slate-900">
                  Email the team
                </h2>
                <p className="text-xs md:text-sm text-slate-600">
                  For detailed questions, collaboration ideas, or sharing your story.
                </p>
                <a
                  href="mailto:admin@therelationshipslab.com"
                  className="mt-1 inline-flex items-center text-amber-700 font-medium text-sm md:text-base hover:text-amber-800 underline-offset-4 hover:underline break-all"
                >
                  admin@therelationshipslab.com
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Back button */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex px-8 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 
            text-white rounded-3xl font-serif font-semibold text-sm md:text-base shadow-lg 
            hover:shadow-xl hover:scale-[1.03] transition"
          >
            Back to Recovery Lab
          </Link>
        </div>
      </div>
    </div>
  );
}




