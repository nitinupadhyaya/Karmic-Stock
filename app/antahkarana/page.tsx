'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  HeartPulse,
  Brain,
  UserCircle2,
  Layers,
} from 'lucide-react';

const cardMotion = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

function FlipCard({
  icon: Icon,
  title,
  subtitle,
  front,
  back,
  color,
}: any) {
  return (
    <motion.div
      whileHover={{ rotateY: 180 }}
      transition={{ duration: 0.6 }}
      className="relative h-80 w-full [transform-style:preserve-3d]"
    >
      {/* FRONT */}
      <div
        className={`absolute inset-0 rounded-3xl p-8 shadow-md
        bg-white/90 backdrop-blur border ${color}
        [backface-visibility:hidden]`}
      >
        <Icon className="w-10 h-10 mb-4" />
        <h3 className="font-serif text-xl mb-1">{title}</h3>
        <p className="text-sm text-slate-600 mb-4">{subtitle}</p>
        <p className="text-slate-700">{front}</p>
      </div>

      {/* BACK */}
      <div
        className={`absolute inset-0 rounded-3xl p-8 shadow-md
        bg-white/95 backdrop-blur border ${color}
        [transform:rotateY(180deg)]
        [backface-visibility:hidden]`}
      >
        <h4 className="font-serif text-lg mb-3">When this is active</h4>
        <p className="text-slate-700 leading-relaxed">{back}</p>
      </div>
    </motion.div>
  );
}


export default function AntahkaranaIntroPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20 space-y-16">

       


        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-10 shadow-[0_24px_80px_rgba(15,23,42,0.12)] border border-amber-100/70 text-center relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-20 w-64 h-64 bg-amber-200/25 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-24 w-72 h-72 bg-rose-200/20 rounded-full blur-3xl" />

          <div className="relative z-10 space-y-6">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              How is your inner world responding right now?
            </h1>

            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              This short reflection helps you see <strong>where emotional activity is happening</strong> —
              so you know how to respond with clarity, not force.
            </p>

            <p className="text-sm text-slate-500">
              3–4 minutes · No diagnosis · No labels
            </p>
          </div>
        </motion.section>

        {/* FOUR FACULTIES */}
        <section className="grid md:grid-cols-2 gap-8">

          {/* MANAS */}
          <motion.div
            {...cardMotion}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="bg-white/90 backdrop-blur border border-amber-200/60
                       rounded-3xl p-8 shadow-md hover:shadow-lg transition"
          >
            <FlipCard
  icon={HeartPulse}
  title="Manas"
  subtitle="Emotional reactivity"
  front="The part of you that feels first and fastest."
  back="Emotions surge before thought. Relief is sought before understanding. The nervous system is leading."
  color="border-rose-200"
/>
            {/*
            <HeartPulse className="w-9 h-9 text-amber-600 mb-4" />
            <h3 className="font-serif text-xl text-slate-900 mb-2">
              Manas
            </h3>
            <p className="text-sm text-slate-600 mb-3">
              Emotional reactivity
            </p>
            <p className="text-slate-700 leading-relaxed">
              The part of you that feels first and fastest.
              Emotional waves, restlessness, sudden heaviness or anxiety
              often arise here.
            </p>
            */}

          </motion.div>

          {/* BUDDHI */}
          <motion.div
            {...cardMotion}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="bg-white/90 backdrop-blur border border-slate-200/60
                       rounded-3xl p-8 shadow-md hover:shadow-lg transition"
          >

             <FlipCard
  icon={Brain}
  title="Buddhi"
  subtitle="Meaning & interpretation"
  front="The part of you that thinks, analysis and makes decisions."
  back="The part that explains, analyses, and tries to understand.
              Overthinking, replaying conversations, and searching for clarity
              live here."
  color="border-amber-200"
/>
             {/*       
            <Brain className="w-9 h-9 text-slate-600 mb-4" />
            <h3 className="font-serif text-xl text-slate-900 mb-2">
              Buddhi
            </h3>
            <p className="text-sm text-slate-600 mb-3">
              Meaning & interpretation
            </p>
            <p className="text-slate-700 leading-relaxed">
              The part that explains, analyses, and tries to understand.
              Overthinking, replaying conversations, and searching for clarity
              live here.
            </p>
            */}
          </motion.div>

          {/* AHAMKARA */}
          <motion.div
            {...cardMotion}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -6 }}
            className="bg-white/90 backdrop-blur border border-rose-200/60
                       rounded-3xl p-8 shadow-md hover:shadow-lg transition"
          >

            <FlipCard
  icon={UserCircle2}
  title="Ahaṅkāra"
  subtitle="Identity & self-worth"
  front="The part of you that identifies with the self, the I."
  back="The part that asks, “What does this say about me?”
              Hurt pride, shame, defensiveness, or feeling unseen
              often arise here."
  color="border-red-200"
/>
            {/*
            <UserCircle2 className="w-9 h-9 text-rose-600 mb-4" />
            <h3 className="font-serif text-xl text-slate-900 mb-2">
              Ahaṅkāra
            </h3>
            <p className="text-sm text-slate-600 mb-3">
              Identity & self-worth
            </p>
            <p className="text-slate-700 leading-relaxed">
              The part that asks, “What does this say about me?”
              Hurt pride, shame, defensiveness, or feeling unseen
              often arise here.
            </p>
            */}

          </motion.div>

          {/* CITTA */}
          <motion.div
            {...cardMotion}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -6 }}
            className="bg-white/90 backdrop-blur border border-emerald-200/60
                       rounded-3xl p-8 shadow-md hover:shadow-lg transition"
          >

 <FlipCard
  icon={Layers}
  title="Citta"
  subtitle="Memory & emotional patterns"
  front="The stories we repeat about ourselves."
  back=" The part that remembers emotionally.
              Old feelings repeating, familiar relationship patterns,
              or sudden intensity often emerge from here."
  color="border-blue-200"
/>
            {/*        
            <Layers className="w-9 h-9 text-emerald-600 mb-4" />
            <h3 className="font-serif text-xl text-slate-900 mb-2">
              Citta
            </h3>
            <p className="text-sm text-slate-600 mb-3">
              Memory & emotional patterns
            </p>
            <p className="text-slate-700 leading-relaxed">
              The part that remembers emotionally.
              Old feelings repeating, familiar relationship patterns,
              or sudden intensity often emerge from here.
            </p>
            */}
          </motion.div>

        </section>

         {/* THREE BODIES FLOW */}
<motion.section
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  className="relative bg-white/90 backdrop-blur-2xl rounded-4xl p-10
             shadow-[0_24px_80px_rgba(15,23,42,0.12)]
             border border-amber-100/70 overflow-hidden"
>
  {/* ambient glows */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 left-1/2 -translate-x-1/2
                    w-[500px] h-[500px]
                    bg-amber-200/20 rounded-full blur-3xl" />
    <div className="absolute bottom-0 right-1/4
                    w-[400px] h-[400px]
                    bg-emerald-200/20 rounded-full blur-3xl" />
  </div>

  <div className="relative z-10 text-center space-y-6">
    <h1 className="font-serif text-3xl md:text-4xl text-slate-900">
      Your inner experience has layers
    </h1>

    <p className="text-slate-600 max-w-3xl mx-auto">
      Emotional pain does not live only in thoughts —
      it moves through the body, the inner mind, and deeper memory patterns.
    </p>

    {/* LAYER STACK */}
    <div className="mt-12 flex flex-col items-center space-y-6">

      {/* CAUSAL */}
      <div className="px-10 py-6 rounded-full
                      bg-rose-100/70 border border-rose-200
                      text-rose-800 text-sm shadow">
        Causal Body · Deep tendencies & meaning patterns
      </div>

      {/* SUBTLE */}
      <div className="px-12 py-8 rounded-full
                      bg-emerald-100/70 border border-emerald-200
                      text-emerald-800 text-base shadow-lg">
        Subtle Body · Thoughts, emotions, identity, memory  
        <div className="mt-2 text-xs text-emerald-700">
          (Mind · Senses · Inner instruments — 17 interacting functions)
        </div>
      </div>

      {/* PHYSICAL */}
      <div className="px-10 py-6 rounded-full
                      bg-amber-100/70 border border-amber-200
                      text-amber-800 text-sm shadow">
        Physical Body · Nervous system & sensations
      </div>
    </div>

    <p className="pt-6 text-sm text-slate-500">
      This reflection focuses on the <strong>subtle body</strong> —
      where emotional experience is interpreted and shaped.
    </p>
  </div>
</motion.section>

        {/* CTA */}
        <div className="text-center pt-8">
          <Link
            href="/antahkarana/assessment"
            className="inline-flex px-10 py-5 bg-gradient-to-r
                       from-amber-500 via-orange-500 to-rose-500
                       text-white rounded-3xl font-serif font-bold
                       text-lg shadow-2xl hover:shadow-3xl
                       hover:scale-[1.03] transition"
          >
            Begin Inner Reflection
          </Link>

          <p className="mt-4 text-sm text-slate-500">
            You may resonate with more than one — that’s normal.
          </p>
        </div>

      </div>
    </div>
  );
}
