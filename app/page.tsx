'use client';

import { motion} from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Reveal } from '@/components/reveal';
import { ClarityFlow } from '@/components/ClarityFlow';
import { EarthenLamp } from '@/components/EarthenLampIcon';
import Image from 'next/image'
import { useState } from 'react';



import Link from 'next/link';
import {
  ArrowRight,
  Heart,
  MessageCircle,
  BrainCircuit,
  Flame,
} from 'lucide-react';
import { TextRenderingMode } from 'pdf-lib';



const lineVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const testimonials = [
  {
    text:
      'I truly believe that relationship counselling has become one of the most important needs of our time. Whether in our professional or personal lives, we are all navigating immense pressure and emotional stress. In such moments, having a guiding hand—someone who helps us gain clarity and move forward with confidence—can make a world of difference. That is exactly what The Relationships Lab is doing: addressing a real and urgent need of today’s world. I genuinely wish their mission great success and hope that many people find strength, healing, and direction through their work.',
    name: 'Amitabh Srivastava',
    location: 'New Delhi',
    role: 'Media Visionary, Builder of AajTak News, CoFounder-Voyage Ahead Solutions LLP',
    img: '/testimonials/AmitabS.jpeg',
  },
  {
    text:
      'Having gone through this program, I can genuinely see how valuable it is — not just personally, but in how I now show up for others. It helped me better understand people who feel overwhelmed or emotionally stretched, and gave me tools to guide conversations with more calm, compassion, and presence. The gentle, day-by-day structure makes it feel supportive rather than demanding, which I think is exactly what many people need.',
    name: 'Mona Walker',
    location: 'Australia',
    role: '',
    img: '/testimonials/MonaW.jpeg',
  },
  {
    text:
      'Gurleen Khokhar is an incredible psychologist. The program which they have created (The Relationships Lab) is an outcome of her vast erudition and several years of experience as a Psychologist. She had experienced emotional trauma herself and knows how to deal with emotional issues. I have known Gurleen for several years and I know from her talks that she knows how to deal with psychological problems and also how to deal with them. I highly recommend others to join their program if you are going through emotional turmoil and relationship issues. If you are going through depression or anxiety disorder, then you must try this program and get benefitted from it. I wish Gurleen and The Relationships Lab all the very best for their future endeavors. ',
    name: 'Sreejit Sreedharan',
    location: 'Mumbai, India',
    role: 'Chess Trainer at Upstep Academy, Computer Engineer',
    img: '/testimonials/SreejithS.jpeg',
  },
  {
  text:
      'The Relationships Lab offers a very neat and focussed web experience, easy to comprehend with no clutter.',
    name: 'Brig. Sushil Bhasin',
    location: 'New Delhi, India',
    role: 'Brigadier Indian Army (Retd.), Global keynote speaker, and bestselling author',
    img: '/testimonials/BrigSushil.jpeg',
  },
]

function HelpFunnel() {
  const [input, setInput] = useState('');
  const [step, setStep] = useState<'ask' | 'suggest'>('ask');

  const getSuggestion = () => {
    const text = input.toLowerCase();

    if (
      text.includes('talk') ||
      text.includes('someone') ||
      text.includes('complex') ||
      text.includes('urgent')
    ) {
      return 'counselling';
    }

    if (
      text.includes('breakup') ||
      text.includes('overwhelmed') ||
      text.includes('anxious') ||
      text.includes('hurt')||
      text.includes('heartbreak')||
      text.includes('Heartbreak')
    ) {
      return 'reset';
    }

    return 'explain';
  };

  const suggestion = getSuggestion();

  return (
    <section className="max-w-3xl mx-auto px-6 py-20">
      <div className="bg-white/90 backdrop-blur border border-amber-200/40 rounded-3xl p-8 shadow-lg">
        {step === 'ask' && (
          <>
            <h3 className="font-serif text-2xl text-amber-700 mb-4">
              Not sure where to begin?
            </h3>
            <p className="text-slate-600 mb-4">
              Share what you’re dealing with — in your own words.
            </p>

            <textarea
              className="w-full border border-slate-200 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
              rows={3}
              placeholder="You can write freely here…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button
              onClick={() => setStep('suggest')}
              className="mt-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold"
              disabled={!input.trim()}
            >
              Continue
            </button>
          </>
        )}

        {step === 'suggest' && (
          <>
            <p className="text-slate-600 mb-6">
              Based on what you shared, this may help you most:
            </p>

            {suggestion === 'reset' && (
              <Link
                href="/prescription/preview"
                className="block text-center bg-rose-500 text-white py-4 rounded-xl font-semibold"
              >
                Start the 7-Day Emotional Reset
              </Link>
            )}

            {suggestion === 'explain' && (
              <Link
                href="/explain-this-for-me"
                className="block text-center bg-amber-500 text-white py-4 rounded-xl font-semibold"
              >
                Get Help Explaining a Difficult Situation
              </Link>
            )}

            {suggestion === 'counselling' && (
              <Link
                href="/counselling"
                className="block text-center bg-rose-600 text-white py-4 rounded-xl font-semibold"
              >
                Book a 1-1 Counselling Session
              </Link>
            )}
          </>
        )}
      </div>
    </section>
  );
}


export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/70 via-white to-rose-50/30">

     {/* HERO */}
<section className="relative max-w-5xl mx-auto px-6 pt-24 pb-24 text-center overflow-hidden">

  {/* HERO BACKGROUND AURA */}
  <div className="absolute inset-0 pointer-events-none">
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="absolute -top-24 left-1/2 -translate-x-1/2
                 w-[600px] h-[600px] rounded-full
                 bg-gradient-to-br from-amber-200/30 via-rose-200/20 to-transparent
                 blur-3xl"
    />

    <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute top-10 right-1/4
                 w-[400px] h-[400px] rounded-full
                 bg-gradient-to-br from-rose-200/20 to-transparent
                 blur-3xl"
    />
  </div>

  {/* HERO CONTENT */}
  <div className="relative z-10">

    {/* STAGGERED HEADLINE */}
    <motion.h1
      initial="hidden"
      animate="visible"
      className="font-serif text-4xl md:text-5xl lg:text-6xl text-rose-700 tracking-tight"
    >
      <motion.span
  variants={lineVariants}
  initial="hidden"
  animate="visible"
  transition={{ delay: 0.25 }}
  className="block"
>
  Emotional clarity,
</motion.span>

<motion.span
  variants={lineVariants}
  initial="hidden"
  animate="visible"
  transition={{ delay: 0.5 }}
  className="block text-amber-700 font-semibold mt-2"
>
  grounded in psychology and Indian wisdom
</motion.span>

    </motion.h1>

    {/* CLARITY DIVIDER */}
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: '160px' }}
      transition={{ duration: 1, delay: 0.8 }}
      className="h-[2px] mx-auto mt-6
                 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
    />

    {/* SUBTEXT */}
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.6 }}
      className="mt-8 text-lg text-slate-600 max-w-2xl mx-auto"
    >
      Thoughtful tools for healing emotional pain,
      finding the right words,
      and restoring inner balance — without overwhelm.
    </motion.p>

    {/* OPTIONAL SACRED MICRO-SYMBOL (can delete if too much) */}
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className="flex justify-center mt-8 text-amber-600"
    >
      <EarthenLamp className="w-7 h-7 opacity-80" />
      {/*<Flame className="w-5 h-5 opacity-60" /> */}
    </motion.div>

  </div>
</section>

      {/* CORE SERVICES */}
      <Reveal>
      <section className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 pb-24">

        
        {/* EXPLAIN THIS */}
        <motion.div
          whileHover={{ y: -6 }}
          className="bg-white/90 backdrop-blur-xl border border-amber-200/40
                     rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
        >
          <div className="flex items-center gap-3 mb-4 text-amber-600">
            <span className="text-xs font-semibold tracking-widest uppercase">
               <span className="text-4xl animate-pulse">✍🏻</span>
              Communication Clarity
            </span>
          </div>

          <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Explain This For Me
          </h2>

          <p className="text-slate-600 mb-6 leading-relaxed">
            When you need to explain something sensitive —
            to parents, bosses, or family —
            without sounding defensive, emotional, or unclear.
          </p>

          <ul className="text-sm text-slate-600 space-y-2 mb-6">
            <li>• You describe the situation</li>
            <li>• Choose a tone: soft / neutral / firm</li>
            <li>• Receive a carefully worded response by email</li>
          </ul>

          <Link
            href="/explain-this-for-me"
            className="inline-flex items-center justify-center w-full
                       px-6 py-4 rounded-2xl bg-gradient-to-r
                       from-amber-500 to-orange-500 text-white
                       font-semibold text-lg
                       hover:shadow-lg transition"
          >
            Explain this for me • ₹199
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>

        {/* 7-DAY RESET */}
       {/* 7-DAY RECOVERY */}
<motion.div
  whileHover={{ y: -6 }}
  className="bg-white/90 backdrop-blur-xl border border-rose-200/40
             rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
>
  <div className="flex items-center gap-3 mb-4 text-rose-600">
    <span className="text-xs font-semibold tracking-widest uppercase">
      <span className="text-4xl animate-pulse">💔</span>
      Emotional Recovery
    </span>
  </div>

  <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-4">
    A 7-Day Emotional Recovery
  </h2>

  <p className="text-slate-600 mb-6 leading-relaxed">
    A gentle, day-by-day recovery space to help your nervous system settle,
    soften emotional overwhelm,
    and bring you back to steadiness — without pressure to “move on”.
  </p>

  <ul className="text-sm text-slate-600 space-y-2 mb-6">
    <li>• 10–12 minutes of guided daily grounding</li>
    <li>• Neuroscience-informed + Gita-based reflection</li>
    <li>• PDF + Audio "Pills" (instant access)</li>
    <li style={{ color: '#e07a9c', fontWeight: '900' }}>• An Online Coffee Date with Us!</li>
  </ul>

  <Link
    href="/prescription/preview"
    className="inline-flex items-center justify-center w-full
               px-6 py-4 rounded-2xl bg-gradient-to-r
               from-rose-500 to-pink-500 text-white
               font-semibold text-lg
               hover:shadow-lg transition"
  >
    Begin a calm recovery
    <ArrowRight className="ml-2 w-5 h-5" />
  </Link>
</motion.div>



               {/* SANKALPA CTA */}
<motion.div
  whileHover={{ y: -6 }}
  className="bg-white/90 backdrop-blur-xl border border-amber-200/40
             rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
>
  <div className="flex items-center gap-3 mb-4 text-amber-500">
    <span className="text-xs font-semibold tracking-widest uppercase">
      <span className="text-4xl animate-pulse">🧘‍♂️</span>
      Sankalpa Manifestation
    </span>
    <span className="ml-2 px-2 py-1 text-xs font-bold text-amber-700 bg-amber-100 rounded-full">
    Alpha Trial Version
  </span>
  </div>

  <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-4">
   Karma Theory Aligned Manifestation
  </h2>

  <p className="text-slate-600 mb-6 leading-relaxed">
    Try our new manifestation module grounded in Karma Theory.
    Receive AI-assisted reflections that gently guide you toward conscious alignment of Karma with your Manifestation.
  </p>

  <ul className="text-sm text-slate-600 space-y-2 mb-6">
    <li>• Set your Sankalpa (intention)</li>
    <li>• Record your thoughts, words, and actions</li>
    <li>• Receive AI reflections to notice patterns</li>
  </ul>

  <Link
    href="/sankalpa"
    className="inline-flex items-center justify-center w-full
               px-6 py-4 rounded-2xl bg-gradient-to-r
               from-amber-300/90 to-amber-500 text-white
               font-semibold text-lg
               hover:shadow-lg transition"
  >
    Start Free Manifestation
    <ArrowRight className="ml-2 w-5 h-5" />
  </Link>
</motion.div>
        
        {/* 1-1 COUNSELLING CTA */}
<motion.div
  whileHover={{ y: -6 }}
  className="bg-white/90 backdrop-blur-xl border border-rose-300/40
             rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
>
  <div className="flex items-center gap-3 mb-4 text-rose-700">
    <span className="text-xs font-semibold tracking-widest uppercase">
      <span className="text-4xl animate-pulse">🕊️</span>
      Relationship Saarthi
    </span>
  </div>

  <h2 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-4">
    1-1 Counselling Sessions
  </h2>

  <p className="text-slate-600 mb-6 leading-relaxed">
    For moments when self-guided tools are not enough.
    A calm, confidential space to speak openly,
    reflect deeply, and regain clarity.
  </p>

  <ul className="text-sm text-slate-600 space-y-2 mb-6">
    <li>• 45-minute private session</li>
    <li>• Emotion-focused, clarity-oriented</li>
    <li>• No judgements, No Labels</li>
  </ul>

  <Link
    href="/counselling"
    className="inline-flex items-center justify-center w-full
               px-6 py-4 rounded-2xl bg-gradient-to-r
               from-rose-500 to-pink-600 text-white
               font-semibold text-lg
               hover:shadow-lg transition"
  >
    Book 1-1 Session
    <ArrowRight className="ml-2 w-5 h-5" />
  </Link>
</motion.div>


      </section>


 
      </Reveal>



      <ClarityFlow />

      



      {/* CREDIBILITY STRIP */}
      <Reveal>
      <section className="py-8 text-center bg-white/60 border-y border-slate-200">
        <p className="text-xl text-amber-600">
          Rooted in cognitive psychology • CBT principles • Indian Knowledge Systems  
          <br />
          Not therapy. Not diagnosis. Just clarity and support.
        </p>
      </section>
      </Reveal>

      <Reveal>
      <section className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
    <div>
    <h3 className="font-serif text-2xl text-amber-700 mb-4">
      Who this is for
    </h3>
    <ul className="space-y-2 text-slate-600">
      <li>• You feel emotionally overwhelmed but want clarity</li>
      <li>• You prefer calm structure over motivational hype</li>
      <li>• You value psychological and philosophical grounding</li>
    </ul>
  </div>

  <div>
    <h3 className="font-serif text-2xl text-red-900 mb-4">
      Who this is not for
    </h3>
    <ul className="space-y-2 text-slate-600">
      <li>• Crisis situations or severe mental health distress</li>
      <li>• People looking for instant emotional fixes</li>
      <li>• Therapy replacement or diagnosis</li>
    </ul>
  </div>
</section>
  </Reveal>

      {/* TESTIMONIALS */}
<Reveal>
  <section className="max-w-5xl mx-auto px-6 py-20">
    <h3 className="text-center text-xl font-semibold tracking-widest uppercase text-amber-700 mb-12">
      Quiet support, when it mattered
    </h3>

    <div className="grid md:grid-cols-2 gap-8">
      {testimonials.map((t, i) => (
        <article
          key={i}
          className="relative h-full bg-white/90 backdrop-blur border border-slate-200/70 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          {/* subtle quote mark */}
          <span className="pointer-events-none absolute -top-4 left-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-700 text-xl">
            &ldquo;
          </span>

          {/* content */}
          <p className="mt-4 text-slate-800 leading-relaxed">
            {t.text}
          </p>

          {/* person row */}
          <div className="mt-6 flex items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border border-amber-100 bg-amber-50">
              <Image
                src={t.img}
                alt={`${t.name} from ${t.location}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-sm font-semibold text-slate-900">
                {t.name}
              </span>
              <span className="text-xs text-slate-500">
                {t.role} · {t.location}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
</Reveal>

     
      <Reveal>
      <section className="max-w-4xl mx-auto px-6 pb-24 text-slate-600 leading-relaxed">
  <h2 className="text-center font-serif text-2xl text-rose-700 mb-4">
    A science-grounded approach to emotional clarity
  </h2>

  <p className="text-center text-sm" >
    The Relationships Lab combines principles from cognitive psychology,
    nervous system regulation, and Indian contemplative traditions
    to help people process emotional pain without overwhelm.
  </p>
</section>
    </Reveal>

    <HelpFunnel />

    </div>
  );
}

