'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { Heart, Sparkles, BrainCircuit, Layers, Anchor, Shield, Flame, Sunrise } from 'lucide-react';
import { ArrowRight } from "lucide-react";
//import HeroAnimation from './components/HeroAnimation';


const weeks14 = [
{
title: "Week 1 — Stabilisation",
focus: "Grounding the stormy mind, emotional first aid, breakup neuroscience.",
icon: Anchor,
gradient: "from-rose-100 to-rose-200",
},
{
title: "Week 2 — Healthy Detachment",
focus: "Vairagya + rumination control, cognitive reframing.",
icon: Shield,
gradient: "from-amber-100 to-amber-200",
},
{
title: "Week 3 — Identity Repair",
focus: "Healing ego wounds, rebuilding self-worth, attachment triggers.",
icon: Sunrise,
gradient: "from-emerald-100 to-emerald-200",
},
{
title: "Week 4 — Emotional Release",
focus: "Letting go, acceptance, grief processing and closure rituals.",
icon: Flame,
gradient: "from-indigo-100 to-indigo-200",
}
];

const weeks48 = [
{
title: "Week 5 — Relationship With Self",
focus: "Self-compassion, loneliness healing, nervous system safety.",
icon: Heart,
gradient: "from-purple-100 to-purple-200",
},
{
title: "Week 6 — Relational Wisdom",
focus: "Attachment styles, conflict wisdom, guna dynamics.",
icon: Sparkles,
gradient: "from-sky-100 to-sky-200",
},
{
title: "Week 7 — Rewriting Patterns",
focus: "Schema healing, boundaries, new behavioural templates.",
icon: BrainCircuit,
gradient: "from-pink-100 to-pink-200",
},
{
title: "Week 8 — Integration",
focus: "Spiritual grounding, resilience planning, sthitaprajna mind.",
icon: Layers,
gradient: "from-lime-100 to-lime-200",
}
];


export default function Home() {
  const text = "Invest in Emotions-Blending Indian wisdom with Modern Psychology for your emotional growth";
  //const text2 = "Blending Indian wisdom with Modern Psychology for your emotional growth";

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/30 overflow-x-hidden">
      {/* HERO SECTION */}
      {/* Trust line   */}
         

          <p className="text-center text-3xl md:text-5xl font-bold text-amber-600 mb-10 md:mb-14 tracking-tight">
           {text}
          </p>
<motion.div
  initial={{ opacity: 0, x: -60 }}
  animate={{ opacity: 1, x: 60 }}
  transition={{ duration: 0.8 }}
  className="flex flex-col items-center justify-center text-center space-y-4"
>
  {/* Beautiful Pink Box with Heart Pulse */}
  <div className="inline-flex items-center px-5 py-3 rounded-full bg-white/90 backdrop-blur-xl border border-pink-200/60 shadow-xl hover:shadow-2xl transition-all duration-300">
    
    {/* Animated Heart Ping */}
    <div className="flex justify-center mb-3">
      <span className="text-4xl animate-pulse">💔</span>
    </div>
    {/*
    <span className="relative flex h-3 w-3">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
    </span> */}

    <span className="ml-3 text-2x lg:text-sm font-semibold uppercase tracking-widest text-rose-700 font-serif">
      Heartbreak Relief • 7-Day Reset
    </span>
  </div>

  {/* Emotional Appeal Text */}
  <p className="text-sm lg:text-base text-rose-700 font-medium max-w-md leading-relaxed">
    If your heart feels heavy right now, you don’t have to go through it alone.  
    This gentle 7-Day Emotional Reset Kit gives you calm, clarity, and support — starting today.
  </p>

  {/* Huge CTA Button */}
  <Link
    href="https://rzp.io/r/HQp3jYiz"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 text-white text-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300">
      ❤️ Buy the 7-Day Emotional Recovery Prescription – Only ₹1,199
    </button>
  </Link>
   <p className="text-sm text-pink-700/80 font-medium mt-2 text-center">
      Prescription- An instructional PDF with audio healing links sent instantly after payment.
    </p>

</motion.div>


  

        
      <section className="min-h-[85vh] lg:min-h-[88vh] max-h-screen relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-gradient-to-r from-emerald-200/15 to-rose-200/15 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-orange-200/10 rounded-full blur-xl animate-pulse delay-500" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 lg:px-6 py-14 lg:py-20 xl:py-24 h-full">
          
          
          <div className="grid lg:grid-cols-2 items-stretch gap-8 overflow-y-auto lg:gap-12 h-full">
            {/* LEFT: Hero Copy */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:pr-8 space-y-6 lg:space-y-8 max-w-lg lg:max-w-none flex flex-col justify-center h-full"
            >
              <div className="inline-flex items-center px-4 lg:px-5 py-2 lg:py-2.5 rounded-full bg-white/95 backdrop-blur-xl border border-amber-100/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full mr-2 lg:mr-3 animate-ping" />
                <span className="text-xs lg:text-sm font-semibold uppercase tracking-widest text-amber-800 font-serif">
                  8-Week No Contact Companion
                </span>
              </div>

              <div className="space-y-4 lg:space-y-6">
                <h1 className="font-serif text-4xl md:text-5xl lg:text-[4.5rem] xl:text-6xl 2xl:text-7xl leading-[0.92] text-slate-900 tracking-tight">
                  Overcome Breakup Pain
                  <span className="block bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent font-black -mb-1 lg:-mb-2">
                    in just 28 days
                  </span>
                </h1>
                <p className="text-lg md:text-xl lg:text-xl xl:text-2xl text-slate-700 font-medium leading-relaxed max-w-xl">
                  Daily tracking + Gita insights + Modern Psychology.{` `}
                  <strong className="text-amber-700 font-black">
                    87% report 60% urge reduction by Week 2.
                  </strong>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-4 lg:pt-6">
                <Link
                  href="/auth"
                  className="group relative px-8 lg:px-10 py-5 lg:py-6 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-lg lg:text-xl font-bold text-white rounded-2xl lg:rounded-3xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 overflow-hidden font-serif tracking-wide uppercase"
                >
                  <span className="relative z-10 flex items-center gap-2 lg:gap-3">
                    Start 7-Day Trial
                    <ArrowRightIcon className="w-5 h-5 lg:w-6 lg:h-6 group-hover:translate-x-2 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-sm -skew-x-12 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
                </Link>

                <Link
                  href="#science"
                  className="group inline-flex items-center px-8 lg:px-10 py-5 lg:py-6 border border-amber-200 hover:border-amber-300 bg-white/90 backdrop-blur-xl hover:bg-white shadow-xl hover:shadow-2xl text-lg lg:text-xl font-semibold text-amber-800 rounded-2xl lg:rounded-3xl hover:scale-[1.02] hover:-translate-y-1 transition-all duration-400 font-serif"
                >
                  See Science (90s)
                  <CheckCircleIcon className="w-5 h-5 lg:w-6 lg:h-6 ml-2 text-emerald-500 group-hover:scale-110 transition-transform" />
                </Link>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="pt-8 lg:pt-10 border-t border-amber-100/60 mt-auto"
              >
                <div className="flex flex-wrap items-center gap-3 lg:gap-4 text-xs lg:text-sm text-amber-800 font-semibold">
                  <span className="flex items-center gap-1.5 lg:gap-2">
                    <CheckCircleIcon className="w-4 h-4 lg:w-5 lg:h-5 text-emerald-500" />
                    12 min daily commitment
                  </span>
                  <span className="flex items-center gap-1.5 lg:gap-2">
                    <CheckCircleIcon className="w-4 h-4 lg:w-5 lg:h-5 text-emerald-500" />
                    Rooted in Indian Knowledge Systems and Psychology
                  </span>
                  
                  <span className="flex items-center gap-1.5 lg:gap-2">
                    <CheckCircleIcon className="w-4 h-4 lg:w-5 lg:h-5 text-emerald-500" />
                    From grief to clarity
                  </span>
                  
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT: Results Visual – adjusted layout */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative lg:pl-6 w-full h-full flex items-center justify-center lg:justify-start p-4"
            >
              <div className="group relative bg-white/95 backdrop-blur-3xl border-2 border-amber-100/60 shadow-2xl rounded-3xl lg:rounded-4xl p-6 lg:p-8 xl:p-10 w-full max-w-xs lg:max-w-sm xl:max-w-md mx-auto lg:mx-0 max-h-[78vh] hover:shadow-4xl hover:-translate-y-3 transition-all duration-1000">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 via-white/80 to-rose-50/40 opacity-0 overflow-y-auto group-hover:opacity-100 transition-opacity duration-1000" />

                <div className="relative z-20 space-y-6 lg:space-y-7">
                  {/* Header */}
                  <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-emerald-200 px-4 lg:px-6 py-2.5 lg:py-3 rounded-full text-xs lg:text-sm font-bold text-emerald-800 shadow-lg backdrop-blur-sm">
                    <CheckCircleIcon className="w-4 h-4 lg:w-5 lg:h-5 mr-1.5 lg:mr-2 -ml-0.5 lg:-ml-1" />
                    Week 1 Results • Real Users
                  </div>

                  {/* Stats Grid – now 2 columns max */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
                    {/* Pain Reduction */}
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="space-y-2 p-4 lg:p-5 bg-gradient-to-b from-white/60 to-transparent rounded-xl lg:rounded-2xl backdrop-blur-sm border border-white/50"
                    >
                      <div className="text-2xl md:text-3xl lg:text-4xl font-black bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent leading-tight">
                        8 → 4.2
                      </div>
                      <p className="text-[10px] md:text-xs lg:text-xs text-slate-600 uppercase tracking-widest font-bold text-amber-700 mb-0.5">
                        Heartbreak Distress
                      </p>
                      <div className="inline-flex items-center bg-emerald-100 px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold text-emerald-700">
                        ↓ 47% Week 1
                      </div>
                    </motion.div>

                    {/* Sleep Improvement */}
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="space-y-2 p-4 lg:p-5 bg-gradient-to-b from-emerald-50/40 to-transparent rounded-xl lg:rounded-2xl backdrop-blur-sm border border-white/50"
                    >
                      <div className="text-2xl md:text-3xl lg:text-4xl font-black text-emerald-600 leading-tight">
                        +2.3
                      </div>
                      <p className="text-[10px] md:text-xs lg:text-xs text-slate-600 uppercase tracking-widest font-bold text-emerald-700 mb-0.5">
                        Sleep Quality
                      </p>
                      <div className="inline-flex items-center bg-emerald-100 px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold text-emerald-700">
                        Self-reported
                      </div>
                    </motion.div>

                    {/* Urge Reduction */}
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-2 p-4 lg:p-5 bg-gradient-to-b from-amber-50/40 to-transparent rounded-xl lg:rounded-2xl backdrop-blur-sm border border-white/50 sm:col-span-2"
                    >
                      <div className="text-2xl md:text-3xl lg:text-4xl font-black text-amber-600 leading-tight">
                        72%
                      </div>
                      <p className="text-[10px] md:text-xs lg:text-xs text-slate-600 uppercase tracking-widest font-bold text-orange-600 mb-0.5">
                        Urge Reduction
                      </p>
                      <div className="inline-flex items-center bg-emerald-100 px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold text-emerald-700">
                        Contact cravings
                      </div>
                    </motion.div>
                  </div>

                  {/* Testimonial */}
                  <div className="pt-4 lg:pt-6 border-t-2 border-amber-100/50">
                    <div className="bg-gradient-to-r from-slate-100/70 to-slate-200/50 p-4 lg:p-5 xl:p-6 rounded-2xl lg:rounded-3xl backdrop-blur-xl border border-slate-200/50 shadow-inner">
                      <p className="text-xs md:text-sm lg:text-base text-slate-700 italic text-center leading-relaxed font-serif mb-2.5 lg:mb-3">
                        Week 1 was pure magic. The AI insights felt like having a therapist who actually understands Indian psychology plus modern science.
                      </p>
                      <p className="text-center text-[11px] md:text-xs lg:text-sm font-semibold text-slate-600 tracking-wide uppercase">
                        Priya S. • Software Engineer • Week 1 Complete
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    <section className="w-full py-20 bg-white" id="healing-program">
<div className="max-w-5xl mx-auto px-6 text-center">
<h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-4">
The 8-Week Heartbreak Healing Program
</h2>
<p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mb-12">
A structured, science-backed & wisdom-rooted path to emotional freedom.
</p>

<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
  {weeks14.map((week, index) => {
    const Icon = week.icon;

    return (
      <motion.div
        key={index}
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 200 }}
        className={`p-6 rounded-3xl bg-gradient-to-br ${week.gradient}
                   border border-white/40 text-center space-y-3 shadow-sm`}
      >
        <Icon className="mx-auto w-8 h-8 text-amber-700" />

        <h3 className="font-semibold text-amber-800 mb-1 text-lg">
          {week.title}
        </h3>

        <p className="text-slate-700 text-sm leading-relaxed">
          {week.focus}
        </p>
      </motion.div>
    );
  })}
</div>

<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
  {weeks48.map((week, index) => {
    const Icon = week.icon;

    return (
      <motion.div
        key={index}
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 200 }}
        className={`p-6 rounded-3xl bg-gradient-to-br ${week.gradient}
                   border border-white/40 text-center space-y-3 shadow-sm`}
      >
        <Icon className="mx-auto w-8 h-8 text-amber-700" />

        <h3 className="font-semibold text-amber-800 mb-1 text-lg">
          {week.title}
        </h3>

        <p className="text-slate-700 text-sm leading-relaxed">
          {week.focus}
        </p>
      </motion.div>
    );
  })}
</div>

<div className="mt-12 flex flex-col items-center gap-4">
<a
href="/auth"
className="px-6 py-3 rounded-full bg-amber-600 text-white font-medium hover:bg-amber-700 transition flex items-center gap-2"
>
Start Free 1‑Week Trial <ArrowRight size={18} />
</a>
<p className="text-slate-500 text-sm">
Unlock the entire 8‑week program with premium access.
</p>
</div>
</div>
</section>


      {/* SCIENCE SECTION */}
      <section id="science" className="py-24 lg:py-32 px-6 lg:px-12 bg-gradient-to-b from-white/70 via-slate-50 to-amber-50/30">
        <div className="max-w-6xl mx-auto">
          {/* Science Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 lg:mb-24"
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
                  Perform action without attachment- (Gita 2.47). Daily wisdom helps you reframe pain and reduce obsessive thinking.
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
            className="text-center mt-24 lg:mt-32"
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

      {/* Explain This For Me – Gentle CTA */}
<section className="py-24 px-6 lg:px-12 bg-gradient-to-b from-white via-rose-50/30 to-white">
  <div className="max-w-4xl mx-auto text-center">
    
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-flex items-center bg-white/90 backdrop-blur-xl border border-rose-200/50 shadow-xl px-6 py-3 rounded-full mb-8"
    >
      <span className="text-sm font-semibold tracking-widest text-rose-700 font-serif uppercase">
        Quiet Support • Difficult Conversations
      </span>
    </motion.div>

    <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-slate-900 font-black tracking-tight mb-6">
      Need help explaining something
      <span className="block text-rose-600">to a parent, boss, or family?</span>
    </h3>

    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
      Sometimes clarity is not about emotions —
      it’s about finding the right words.
      <br />
      This service helps you express difficult truths
      calmly, respectfully, and without damage.
    </p>

    <p className="text-sm text-slate-500 max-w-xl mx-auto mb-10">
      This is wording support only — not counseling, therapy, or advice.
    </p>

    <Link
      href="/explain-this-for-me"
      className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-lg font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.03] transition-all duration-500 font-serif"
    >
      Explain this for me @ 199 only
      <ArrowRight className="w-5 h-5" />
    </Link>
  </div>
</section>


      {/* ANGEL INVESTORS SECTION */}
      <section className="py-20 lg:py-24 px-6 lg:px-12 bg-gradient-to-r from-emerald-50/50 via-white/80 to-amber-50/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 lg:mb-20"
          >
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-emerald-200 px-6 py-3 rounded-full text-lg font-bold text-emerald-800 shadow-lg backdrop-blur-sm mb-6">
              <CheckCircleIcon className="w-6 h-6 mr-3" />
              🙏 Angel Investors
            </div>
            <h3 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-slate-900 font-black tracking-tight mb-4">
              Powered by Visionaries
            </h3>
            <p className="text-xl lg:text-2xl text-slate-700 font-medium leading-relaxed max-w-3xl mx-auto">
              Grateful to these angel investors for fueling our mission.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Investor 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-emerald-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center text-3xl font-bold text-white group-hover:scale-110 transition-transform">
                  SR
                </div>
                <h4 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-emerald-700">
                  Srinath Reddy
                </h4>
                {/*<p className="text-emerald-700 font-bold text-lg mb-4">₹5L</p>*/}
                <p className="text-sm text-slate-600 font-medium">Senior Technologist @ Meta</p>
              </div>
            </motion.div>

            {/* Investor 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-amber-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center text-3xl font-bold text-white group-hover:scale-110 transition-transform">
                  PS
                </div>
                <h4 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-amber-700">
                  PS Upadhyaya
                </h4>
                {/*<p className="text-amber-700 font-bold text-lg mb-4">₹3L</p> */}
                <p className="text-sm text-slate-600 font-medium">Angel Investor</p>
              </div>
            </motion.div>

            {/* Investor 3 */}
            <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative bg-white/90 backdrop-blur-xl border border-rose-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-rose-400 to-pink-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center text-3xl font-bold text-white group-hover:scale-110 transition-transform">
              GK
            </div>
            <h4 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-rose-700">
            Gurleen Khokhar
            </h4>
            <p className="text-sm text-slate-600 font-medium">Psychologist and Spiritual Healer</p>
            </div>
          </motion.div>
        

            {/* Add More Investors Here 
            <div className="md:col-span-2 lg:col-span-3 text-center py-12">
              <p className="text-lg text-slate-600 font-medium italic font-serif">
                More angels joining daily to make healing accessible to everyone.
              </p>
            </div>
            */}
          </div>
        </div>
      </section>

      {/* Disclaimer Footer 
      <footer className="py-12 px-6 text-center text-gray-500 text-sm bg-white/60 border-t border-gray-100">
        <p>
          © {new Date().getFullYear()} The Relationships Lab. Fusion of Indian knowledge systems and modern psychology for emotional healing.
        </p>
      </footer>
      */}
    </div>
  );
}

