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
  const text = "Coming Soon";
  //const text2 = "Blending Indian wisdom with Modern Psychology for your emotional growth";

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/30 overflow-x-hidden">
      {/* HERO SECTION */}
      {/* Trust line   */}
         

          <p className="text-center text-3xl md:text-5xl font-bold text-amber-600 mb-10 md:mb-14 tracking-tight">
           {text}
          </p>


  

        
      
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

          
        </div>
      </section>
    </div>
  );
}
