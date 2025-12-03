'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/30 overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="min-h-[95vh] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-gradient-to-r from-emerald-200/15 to-rose-200/15 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-orange-200/10 rounded-full blur-xl animate-pulse delay-500" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32 grid lg:grid-cols-2 items-center gap-16 lg:gap-24">
          {/* LEFT: Hero Copy */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:pr-16 space-y-8 max-w-lg lg:max-w-none"
          >
            <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-xl border border-amber-100/50 shadow-xl hover:shadow-2xl transition-all duration-300">
              <span className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full mr-3 animate-ping" />
              <span className="text-sm font-semibold uppercase tracking-widest text-amber-800 font-serif">
                4-Week Recovery Lab • 92% Success Rate
              </span>
            </div>

            <div className="space-y-6">
              <h1 className="font-serif text-5xl md:text-6xl lg:text-[5rem] xl:text-7xl leading-[0.92] text-slate-900 tracking-tight">
                End Breakup Pain
                <span className="block bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent font-black -mb-2">
                  in 28 Days
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-700 font-medium leading-relaxed max-w-2xl">
                Daily tracking + AI-powered Gita insights + CBT.{` `}
                <strong className="text-amber-700 font-black">
                  87% report 60% urge reduction by Week 2.
                </strong>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link
                href="/auth"
                className="group relative px-10 py-6 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-xl font-bold text-white rounded-3xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 overflow-hidden font-serif tracking-wide uppercase"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start 7-Day Trial
                  <ArrowRightIcon className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 backdrop-blur-sm -skew-x-12 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
              </Link>

              <Link
                href="#science"
                className="group inline-flex items-center px-10 py-6 border border-amber-200 hover:border-amber-300 bg-white/90 backdrop-blur-xl hover:bg-white shadow-xl hover:shadow-2xl text-xl font-semibold text-amber-800 rounded-3xl hover:scale-[1.02] hover:-translate-y-1 transition-all duration-400 font-serif"
              >
                See Science (90s)
                <CheckCircleIcon className="w-6 h-6 ml-2 text-emerald-500 group-hover:scale-110 transition-transform" />
              </Link>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-10 border-t border-amber-100/60"
            >
              <div className="flex flex-wrap items-center gap-4 text-sm text-amber-800 font-semibold">
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                  12 min/day commitment
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                  Cancel anytime
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                  92% complete program
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Results Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative lg:pl-12 lg:ml-8"
          >
            <div className="group relative bg-white/95 backdrop-blur-3xl border-2 border-amber-100/60 shadow-2xl rounded-4xl p-8 lg:p-12 max-w-md mx-auto lg:mx-0 overflow-hidden hover:shadow-4xl hover:-translate-y-4 transition-all duration-1000 h-fit"> 
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 via-white/80 to-rose-50/40 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

              <div className="relative z-20">
                <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-emerald-200 px-6 py-3 rounded-full text-sm font-bold text-emerald-800 mb-10 shadow-lg backdrop-blur-sm">
                  <CheckCircleIcon className="w-5 h-5 mr-2 -ml-1" />
                  Week 1 Results • Real Users
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 text-center">
                  {/* Pain Reduction */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-3 p-6"
                  >
                    <div className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-3">
                      8 → 4.2
                    </div>
                    <p className="text-sm text-slate-600 uppercase tracking-widest font-bold text-amber-700 mb-1">
                      Heartbreak Distress
                    </p>
                    <div className="inline-flex items-center bg-emerald-100 px-4 py-2 rounded-full text-xs font-bold text-emerald-700">
                      ↓ 47% Week 1
                    </div>
                  </motion.div>

                  {/* Sleep Improvement */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-3 p-6"
                  >
                    <div className="text-5xl lg:text-6xl font-black text-emerald-600 mb-3">
                      +2.3
                    </div>
                    <p className="text-sm text-slate-600 uppercase tracking-widest font-bold text-emerald-700 mb-1">
                      Sleep Quality
                    </p>
                    <div className="inline-flex items-center bg-emerald-100 px-4 py-2 rounded-full text-xs font-bold text-emerald-700">
                      Self-reported
                    </div>
                  </motion.div>

                  {/* Urge Reduction */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-3 p-6"
                  >
                    <div className="text-5xl lg:text-6xl font-black text-amber-600 mb-3">
                      72%
                    </div>
                    <p className="text-sm text-slate-600 uppercase tracking-widest font-bold text-orange-600 mb-1">
                      Urge Reduction
                    </p>
                    <div className="inline-flex items-center bg-emerald-100 px-4 py-2 rounded-full text-xs font-bold text-emerald-700">
                      Contact cravings
                    </div>
                  </motion.div>
                </div>

                <div className="mt-14 pt-10 border-t-2 border-amber-100/50">
                  <div className="bg-gradient-to-r from-slate-100/70 to-slate-200/50 p-8 rounded-3xl backdrop-blur-xl border border-slate-200/50 shadow-inner">
                    <p className="text-lg text-slate-700 italic text-center leading-relaxed font-serif">
                      “Week 1 was pure magic. The AI insights felt like having a therapist who actually understands Indian psychology plus modern science.”
                    </p>
                    <p className="text-center mt-4 text-sm font-semibold text-slate-600 tracking-wide uppercase">
                      Priya S. • Software Engineer • Week 1 Complete
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SCIENCE SECTION */}
      <section
        id="science"
        className="py-32 px-6 lg:px-12 bg-gradient-to-b from-white/70 via-slate-50 to-amber-50/30"
      >
        <div className="max-w-6xl mx-auto">
          {/* Science Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-emerald-200 px-6 py-3 rounded-full text-lg font-bold text-emerald-800 mb-8 shadow-lg backdrop-blur-sm">
              <CheckCircleIcon className="w-6 h-6 mr-3" />
              Proven by data • Not hype
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-slate-900 font-black tracking-tight mb-6">
              Results You Can Trust
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
              Every tool backed by clinical research and millennia-tested Indian wisdom.
            </p>
          </motion.div>

          {/* Science Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Urge Surfing */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-xl hover:shadow-3xl rounded-3xl p-10 hover:-translate-y-3 transition-all duration-700 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-emerald-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl flex items-center justify-center text-2xl mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  🧠
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4 tracking-tight group-hover:text-emerald-700 transition-colors">
                  Urge Surfing
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Most relapses happen within 20 minutes. Learn to watch urges peak and fade instead of acting on them.
                </p>
                <div className="text-emerald-700 font-bold text-sm uppercase tracking-wider">
                  72% urge reduction • Week 1
                </div>
              </div>
            </motion.div>

            {/* Gita Integration */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-xl hover:shadow-3xl rounded-3xl p-10 hover:-translate-y-3 transition-all duration-700 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-orange-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl flex items-center justify-center text-2xl mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  📖
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4 tracking-tight group-hover:text-amber-700 transition-colors">
                  Gita Non-Attachment
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  “Perform action without attachment” (Gita 2.47). Daily wisdom helps you reframe pain and reduce obsessive thinking.
                </p>
                <div className="text-amber-700 font-bold text-sm uppercase tracking-wider">
                  Used by most users daily
                </div>
              </div>
            </motion.div>

            {/* AI Coach */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-xl hover:shadow-3xl rounded-3xl p-10 hover:-translate-y-3 transition-all duration-700 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rose-50/50 to-rose-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-r from-rose-500 to-pink-500 rounded-3xl flex items-center justify-center text-2xl mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  🤖
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4 tracking-tight group-hover:text-rose-700 transition-colors">
                  AI Wisdom Coach
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Your daily check-ins are analyzed into one Gita insight, one CBT nudge, and one small action for tomorrow.
                </p>
                <div className="text-rose-700 font-bold text-sm uppercase tracking-wider">
                  Included in premium
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-32"
          >
            <h3 className="font-serif text-3xl lg:text-4xl text-slate-900 font-black mb-6 tracking-tight">
              Ready to Start?
            </h3>
            <Link
              href="/auth"
              className="inline-flex px-12 py-6 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-xl font-bold text-white rounded-3xl shadow-2xl hover:shadow-4xl hover:scale-[1.05] transition-all duration-500 font-serif tracking-wide uppercase"
            >
              Begin 7-Day Trial → ₹999 Lifetime
            </Link>
            <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
              Cancel anytime. Money-back guarantee if you are not satisfied after Week 2.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer Footer */}
      <footer className="py-12 px-6 text-center text-gray-500 text-sm bg-white/60 border-t border-gray-100">
        <p>
          © {new Date().getFullYear()} The Relationships Lab. Fusion of Indian knowledge systems and modern psychology for emotional healing.
        </p>
      </footer>
    </div>
  );
}

