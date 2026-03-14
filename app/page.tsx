'use client';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Reveal } from '@/components/reveal';
import { ClarityFlow } from '@/components/ClarityFlow';
import { EarthenLamp } from '@/components/EarthenLampIcon';
import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import GroundedReflectionEntry from '@/components/GroundedReflectionEntry';
import TriggerTeaser from '@/components/TriggerTeaser';
import RelationshipInsight from '@/components/RelationshipInsight';
import ArgumentTriggerExplorer from '@/components/ArgumentTriggerExplorer';

interface PillarProps {
  title: string;
  subtitle: string;
  desc: string;
  module: string;
  icon: string;
}



const MODULE_ROUTES: Record<string, string> = {
  "7-Day Heartbreak Healing": "/prescription/preview",
  "Explain Me": "/explain-me",
  "Shakti Rhythm": "/shakti-rythm/preview",
  "Counselling": "/counselling",
};


interface GenerationItem {
  name: string;
  years: string;
  theme: string;
  relationWord: string;
  offset:number;
}

const generations: GenerationItem[] = [
 {
    name: "Silent Generation",
    years: "1928–1945",
    theme: "Survival & Duty",
    relationWord: "dharma",
    offset: 0,
  },
  {
    name: "Baby Boomers",
    years: "1946–1964",
    theme: "Responsibility & Stability",
    relationWord: "sacrifice",
    offset: 40,
  },
  {
    name: "Gen X",
    years: "1965–1980",
    theme: "Adjustment & Balance",
    relationWord: "compromise",
    offset: 80,
  },
  {
    name: "Millennials",
    years: "1981–1996",
    theme: "Compatibility & Meaning",
    relationWord: "connection",
    offset: 120,
  },
  {
    name: "Gen Z",
    years: "1997–2012",
    theme: "Boundaries & Identity",
    relationWord: "authenticity",
    offset: 80,
  },
  {
    name: "Gen Alpha",
    years: "2013–2024",
    theme: "Emotional Literacy",
    relationWord: "expression",
    offset: 40,
  },
  {
    name: "Gen Beta",
    years: "2025+",
    theme: "Integration & Awareness",
    relationWord: "presence",
    offset: 0,
  },
];


const lineVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const testimonials = [
  {
    text:
      'Psycological safety is an important component in any relationship.  Its something with the correct skills you can create in all your relationships.  If this is an element that you feel is sorely lacking in your own relationships seek help.  Gurleen Khokhar is an experience psychologist who has started a practice so that she can work with you to create these skills that will bring intimacy to each of your relationships because you feel safe.  She is offering calm, structured emotional support so that you can turn each of your relationships into the relationship that you crave because you finally have the skills you need to make it a reality.  It will improve all your relationships to gain and implement these skills. Begin today.',
    name: 'Cheryl Meyer',
    location: 'Arizona, USA',
    role: 'The Health Muse',
    img: '/testimonials/Cheryl.jpeg',
  },
  {
    text:
      'Being an experienced business soul I have met many experienced souls from every walk of life and gathered the insight into why psychologists are really helpful and much needed for relationships be it any relationship with anyone. Work, educational institutions or at home, we are requiring their skills everywhere. The surety of going back to someone with whose guidance one can be potentially mentally healthy is a great conscious choice and a safe place where no labelling and bias happens. An external validation is sometimes needed for growth and putting lifes puzzled pieces back in alignment. Maybe in  this hyperconnected world of digital age we all require alignment and focus driven approach with structured aspects towards our goals. Gurleen and Nitin are building this website for those who have lost hope in relationships and feel stuck after a break down. I wish them the best and acknowledge their efforts through a large vision for the mental health of relationships to be better. A small seed of thought can do great wonders.The acceptance of working towards a better tomorrow is a great asset. Lets join them and make it happen.',
    name: 'Dr. Kishor Navandar ',
    location: 'Mumbai, India',
    role: 'C.M.D Blue Billion Group, Certified happiness and emotional intelligence coach',
    img: '/testimonials/Kishore.jpeg',
  },

  {
    text:
      'The Relationships Lab effectively uses simple application of trusted techniques to resolve  complex issues. I especially like the set up of the 7-day programs. When one is experiencing a pre- or active mental health issue, taking small steps in set increments is less stressful on the mind as it creates new habits. The Relationship Lab has multiple ways to interact. Choose the way that feels the most comfortable for you.',
    name: 'Dr. Michelle Mras',
    location: 'Denver, USA',
    role: 'Life Coach, Keynote Speaker, Best Selling Author, https://michellemras.com',
    img: '/testimonials/Michelle.png',
  },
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
      'Gurleen Khokhar is an incredible psychologist. The program which they have created (The Relationships Lab) is an outcome of her vast erudition and several years of experience as a Psychologist. She had experienced emotional trauma herself and knows how to deal with emotional issues. I have known Gurleen for several years and I know from her talks that she knows how to deal with psychological problems and also how to deal with them. I highly recommend others to join their program if you are going through emotional turmoil and relationship issues. If you are going through depression or anxiety disorder, then you must try this program and get benefitted from it. I wish Gurleen and The Relationships Lab all the very best for their future endeavors.',
    name: 'Sreejit Sreedharan',
    location: 'Mumbai, India',
    role: 'Chess Trainer at Upstep Academy, Computer Engineer',
    img: '/testimonials/SreejithS.jpeg',
  },
  {
    text:
      'There cannot be a better person than Gurleen to run this program. Having known her for almost a decade now, I assure you that she works towards fulfilment. She lives her life to the lees and strives no less than that for the people who matter. I am sure all those who will walk up to her will return immensely satisfied. I wish her deeds all good luck.',
    name: 'Maneet Singh',
    location: 'Mumbai, India',
    role: 'Education and Publishing Consultant',
    img: '/testimonials/Maneet.jpeg',
  },
  {
    text:
      'The Relationships Lab offers a very neat and focussed web experience, easy to comprehend with no clutter.',
    name: 'Brig. Sushil Bhasin',
    location: 'New Delhi, India',
    role: 'Brigadier Indian Army (Retd.), Global keynote speaker, and bestselling author',
    img: '/testimonials/BrigSushil.jpeg',
  },
  {
    text:
      'Thank you for the wonderful work you are doing at The Relationships Lab. In today’s fast-paced world, guidance around relationships and emotional clarity is truly the need of the hour, and your initiative addresses this with empathy and professionalism. Your approach creates a safe space for reflection, healing, and growth, helping people navigate emotional ambiguity with confidence. Wishing you continued success in making a meaningful difference in many lives. Truly, you only live once—and work like yours helps make that journey more mindful and worthwhile.',
    name: 'Mr. Sanjay Raina',
    location: 'New Delhi, India',
    role: 'Award-Winning Filmmaker & Storyteller,(Honorary Doctorate in Cinema & Television)',
    img: '/testimonials/SanjayRaina.jpeg',
  },
];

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
      text.includes('hurt') ||
      text.includes('heartbreak')
    ) {
      return 'reset';
    }

     if (
      text.includes('women') ||
      text.includes('menstruation') ||
      text.includes('moods') ||
      text.includes('swings') ||
      text.includes('arguments')
    ) {
      return 'shakti';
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
             Still unsure what would help most?
            </h3>
            <p className="text-slate-600 mb-4">
              Share what you’re dealing with-
            </p>
            {/* Situational prompts row */}
            <div className="flex flex-wrap gap-2 mb-4 text-xs">
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
                Going through heartbreak or tough inter-personal relationships?
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-100">
                Are you dealing with a toxic boss or marital discord?
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-50 text-slate-700 border border-slate-200">
                Do you have a fear of missing out or struggle with tough conversations?
              </span>
            </div>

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
                Start the 7-Day Emotional Recovery
              </Link>
            )}

            {suggestion === 'shakti' && (
              <Link
                href="/shakti-rythm/preview"
                className="block text-center bg-rose-500 text-white py-4 rounded-xl font-semibold"
              >
                Start the 3-Day Shakti Rhythm
              </Link>
            )}

            {suggestion === 'explain' && (
              <Link
                href="/explain-me"
                className="block text-center bg-amber-500 text-white py-4 rounded-xl font-semibold"
              >
                Get Clarity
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

function Pillar({
  title,
  subtitle,
  desc,
  module,
  icon,
}: PillarProps) {

  const href = MODULE_ROUTES[module];

  return (
    <Link
      href={href ?? "#"}
      className="block focus:outline-none"
    >
      <motion.div
        whileHover={{ y: -6 }}
        className="cursor-pointer bg-white/80 backdrop-blur
                   border border-amber-100 rounded-2xl
                   p-6 text-center shadow-sm
                   hover:shadow-md transition"
      >
        <div className="text-4xl mb-4">{icon}</div>

        <h4 className="font-serif text-xl text-slate-900">
          {title}
        </h4>

        <p className="text-xs uppercase tracking-wider text-amber-600 mb-3">
          {subtitle}
        </p>

        <p className="text-sm text-slate-600 mb-4">
          {desc}
        </p>

        <span className="text-xs font-semibold text-rose-600">
          → {module}
        </span>
      </motion.div>
    </Link>
  );
}


export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/70 via-white to-rose-50/30">
      {/* HERO */}
      <section className="relative max-w-5xl mx-auto px-6 pt-24 pb-16 text-center overflow-hidden">
        {/* HERO BACKGROUND AURA */}
        
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-amber-200/30 via-rose-200/20 to-transparent blur-3xl"
          />

         <motion.div
  className="absolute inset-0
             bg-[linear-gradient(120deg,rgba(251,191,36,0.18),rgba(244,63,94,0.12),rgba(251,191,36,0.18))]
             bg-[length:200%_200%]"
  animate={{
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
  }}
  transition={{
    duration: 18,
    repeat: Infinity,
    ease: 'easeInOut',
  }}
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

                    {/* GROUNDED REFLECTION ENTRY */}
         <motion.h2
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="
    mt-12
    text-center
    text-xl
    leading-relaxed
    text-slate-700
    max-w-xl
    mx-auto
  "
>
  Many people arrive here unsure where to begin.  
  Answer a few questions below — your responses may help you{" "}
  <span className="text-amber-600/80 font-medium">discover</span> the next steps.
</motion.h2>


<section className="relative">
  {/* soft divider */}
  <div className="mx-auto h-px w-3/4
                  bg-gradient-to-r
                  from-transparent
                  via-amber-300/40
                  to-transparent" />

  <Reveal>
    <div className="mt-16">
      {/*<GroundedReflectionEntry />*/}
      <ArgumentTriggerExplorer />
      {/* <TriggerTeaser /> */}  
    </div>
  </Reveal>
</section>

{/* TRANSITION PAUSE 
<section className="relative py-24">
  <div className="mx-auto h-px w-1/3
                  bg-gradient-to-r
                  from-transparent
                  via-slate-200
                  to-transparent" />
</section>
*/}

<motion.div
            initial={{ width: 0 }}
            animate={{ width: '160px' }}
            transition={{ duration: 1, delay: 0.8 }}
            className="h-[2px] mx-auto mt-6 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
          />

          {/* Situation badges directly under hero copy */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.5 }}
            className="mt-6 flex flex-wrap justify-center gap-3 text-l"
          >
            {/*
            <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
              Going through heartbreak or tough inter-personal relationships?
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-100">
              Are you dealing with a toxic boss or marital discord?
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-50 text-slate-700 border border-slate-200">
              Struggling with existential questions- you only live once vs Dharma?
            </span>
           */}
            <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-100">
              When arguments escalate, most of us lose awareness in the moment. The Argument Lab helps you practice staying calm before the conflict spirals.
            </span>
             
          </motion.div>

<Reveal>
<section className="max-w-5xl mx-auto px-6 py-20 text-center">

<p className="text-xs font-semibold tracking-widest uppercase text-amber-600 mb-2">
Interactive Practice
</p>

<h3 className="font-serif text-3xl text-slate-900 mb-4">
Argument Lab: Learning to Pause Escalation
</h3>

<p className="text-slate-600 max-w-2xl mx-auto mb-8">
Many arguments escalate not because of the issue itself,
but because we lose awareness in the moment.
In the Argument Lab we simulate common conflicts
and practice techniques to pause escalation,
recognise emotional triggers,
and respond with clarity.
</p>

<Link
  href="/argument-lab"
  className="inline-flex items-center px-6 py-4 rounded-2xl
  bg-gradient-to-r from-amber-500 to-orange-500
  text-white font-semibold hover:shadow-lg transition"
>
  Book a Live Practice Session
  <ArrowRight className="ml-2 w-5 h-5" />
</Link>

</section>
</Reveal>
 


          {/* CLARITY DIVIDER */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '160px' }}
            transition={{ duration: 1, delay: 0.8 }}
            className="h-[2px] mx-auto mt-6 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
          />

          {/* SUBTEXT */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto"
          >
           Thoughtful, affordable tools for healing emotional pain —
grounded, practical, and structured for self-healing.

          </motion.p>

          {/* HERO ACTIONS 
<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1.2, duration: 0.6 }}
  className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
>
  <Link
    href="/prescription/preview"
    className="px-6 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold shadow hover:shadow-lg transition"
  >
    Start Emotional Reset
  </Link>

  <Link
    href="/argument-lab"
    className="px-6 py-4 rounded-2xl border border-amber-300 text-amber-700 font-semibold hover:bg-amber-50 transition"
  >
    Argument Lab: Learn to Pause Escalation
  </Link>
</motion.div>
*/}

{/*
<section className="relative">
  <div className="mx-auto h-px w-3/4
                  bg-gradient-to-r
                  from-transparent
                  via-amber-300/40
                  to-transparent" />

  <Reveal>
    <div className="mt-16">
      <p className="mt-12 mb-8 text-center text-slate-600 max-w-xl mx-auto leading-relaxed">
  If your answers stirred something deeper, you don’t have to rush past it.
  This next space is easier — meant for noticing, on a lighter note.
</p>

      <TriggerTeaser /> 
        
    </div>
  </Reveal>
</section>
*/}

 
 <motion.div
            initial={{ width: 0 }}
            animate={{ width: '160px' }}
            transition={{ duration: 1, delay: 0.8 }}
            className="h-[2px] mx-auto mt-6 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
          />

 <h3 className="text-center text-sm font-semibold tracking-widest uppercase text-slate-500 mb-6">
            Or explore some of our self-paced no contact modules
          </h3>


          {/* BIG CENTRAL CTA: 7-DAY RECOVERY */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mt-10 max-w-xl mx-auto"
          >
            <div className="bg-white/90 backdrop-blur-xl border border-rose-200/60 rounded-3xl p-6 shadow-lg">
              <p className="text-sm font-semibold tracking-widest uppercase text-rose-600 mb-2">
                Featured path
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-slate-900 mb-3">
                A 7-Day No Contact Heartbreak Recovery Module
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                A gentle, day-by-day recovery space to help your nervous system settle,
                soften emotional overwhelm,
                and bring you back to steadiness — without pressure to “move on”.
              </p>
               <ul className="text-sm text-slate-600 space-y-2 mb-6">
                <li>• 10–12 minutes of guided daily grounding</li>
                <li>• Neuroscience-informed + Gita-based reflection</li>
                <li>• PDF + Audio "Pills" (instant access)</li>
                <li className="text-rose-700 font-bold text-sm tracking-wide animate-pulse [animation-duration:3s] gap-2">
                  • ✨ Special 45-min online coffee date with us!
                </li>

                </ul>

              <Link
                href="/prescription/preview"
                className="inline-flex items-center justify-center w-full px-6 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-lg hover:shadow-lg transition"
              >
                Begin your calm recovery• ₹2,999 Early Access Price 
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </motion.div>

          {/* SYMBOL */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex justify-center mt-8 text-amber-600"
          >
            <EarthenLamp className="w-7 h-7 opacity-80" />
          </motion.div>
        </div>
      </section>

      {/* SECONDARY OPTIONS STRIP: smaller cards */}
      <section className="relative py-24">
  <div className="mx-auto h-px w-1/3
                  bg-gradient-to-r
                  from-transparent
                  via-slate-200
                  to-transparent" />
</section>

      <Reveal>
        <section className="max-w-5xl mx-auto px-6 pb-20">
        
          <h3 className="text-center text-sm font-semibold tracking-widest uppercase text-slate-500 mb-6">
            Or choose what you need right now
          </h3>
          
          {/* <div className="grid md:grid-cols-3 gap-6">*/}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/*<div className="flex gap-6 overflow-x-auto scroll-smooth pb-4
                [-ms-overflow-style:none] [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden"> */}
  
            {/* Explain This mini card 
            <Link
              href="/explain-this-for-me"
              className="group bg-white/90 backdrop-blur-xl border border-amber-200/40 rounded-2xl p-5 shadow hover:shadow-md transition flex flex-col justify-between"
            >
            */}
            <Link
              href="/explain-me"
              className="min-w-[280px] max-w-[320px] flex-shrink-0
             group bg-white/90 backdrop-blur-xl border
             border-amber-200/40 rounded-2xl p-5 shadow
             hover:shadow-md transition flex flex-col justify-between"
            >
  
              <div>
                <p className="text-[11px] font-semibold tracking-widest uppercase text-amber-600 mb-2">
                  🦉 Human + AI Insight · Situation clarity
                </p>
                

                <h4 className="font-serif text-lg text-slate-900 mb-2">
                 Emotional Clarity Report
                </h4>

                <ul className="text-sm text-slate-600 space-y-2 mb-6">
                  <li>• You describe what is weighing on you</li>
                  <li>• You share optional details for a deeper analysis</li>
                  <li>• Our expert human counselors in collaboration with AI prepare your detailed emotional report</li>
                </ul>
              
                <p className="mt-2 text-sm text-slate-500">
                  Untangling relational dynamics across generations- from dharma to YOLO.
                </p>
              
              </div>

             <span className="mt-4 inline-flex items-center text-sm font-semibold text-amber-700 group-hover:text-amber-800">
              Get Human + AI Insight • ₹1,999
            <ArrowRight className="ml-2 w-5 h-5" />
            </span>
            </Link>

            {/* Sankalpa mini card */}
            {/*
            <Link
              href="/sankalpa"
              className="group bg-white/90 backdrop-blur-xl border border-amber-200/40 rounded-2xl p-5 shadow hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-widest uppercase text-amber-500 mb-2">
                  🧘‍♂️ Sankalpa • Alpha
                </p>
                <h4 className="font-serif text-lg text-slate-900 mb-2">
                  Karma-aligned Manifestation
                </h4>
                <ul className="text-sm text-slate-600 space-y-2 mb-6">
                <li>• Set your Sankalpa (intention)</li>
                <li>• Record your thoughts, words, and actions</li>
                <li>• Receive AI reflections to notice patterns</li>
                </ul>

                <p className="text-xs text-slate-600">
                  Track thoughts, words, and actions around a core intention, with AI reflections.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-amber-700 group-hover:text-amber-800">
                Try the free alpha version
                <ArrowRight className="ml-2 w-5 h-5" />
              </span>
            </Link>
             */}

           
            <Link
              href="/shakti-rythm/preview"
              className="min-w-[280px] max-w-[320px] flex-shrink-0
             group bg-white/90 backdrop-blur-xl border
             border-amber-200/40 rounded-2xl p-5 shadow
             hover:shadow-md transition flex flex-col justify-between"
            >
            <div>
            <p className="text-[11px] font-semibold tracking-widest uppercase text-amber-500 mb-2">
            🌺 Shakti Rhythm · 3-Day
            </p>

            <h4 className="font-serif text-lg text-slate-900 mb-2">
              Understand Her Monthly Rhythm · This is Biology · Not Drama
            </h4>

          <ul className="text-sm text-slate-600 space-y-2 mb-6">
          <li>• Learn how your partner's emotional needs shift across the cycle</li>
          <li>• Recognise when to listen, hold yourself, or step back</li>
          <li>• Reduce conflict by responding instead of reacting</li>
          <li className="text-rose-700 font-bold text-sm tracking-wide animate-pulse [animation-duration:3s] gap-2">
          • ✨ Complementary 45-min know-your-partner online session with us.
          </li>
          </ul>

          <p className="text-xs text-slate-600">
            A calm, practical 3-day guide for men to relate with their female partner with clarity,
            respect, and emotional steadiness.
          </p>
          </div>

          <span className="mt-4 inline-flex items-center text-sm font-semibold text-amber-700 group-hover:text-amber-800">
            3-Day Shakti Rythm • ₹999 
            <ArrowRight className="ml-2 w-5 h-5" />
          </span>
          </Link>



           {/* Counselling mini card */}
            <Link
              href="/counselling"
              className="min-w-[280px] max-w-[320px] flex-shrink-0
              group bg-white/90 backdrop-blur-xl border
              border-amber-200/40 rounded-2xl p-5 shadow
              hover:shadow-md transition flex flex-col justify-between"
              >


              <div>
                <p className="text-[11px] font-semibold tracking-widest uppercase text-rose-600 mb-2">
                  🕊️ Relationship Saarthi
                </p>
                <h4 className="font-serif text-lg text-slate-900 mb-2">
                  1-1 Counselling
                </h4>
                <ul className="text-sm text-slate-600 space-y-2 mb-6">
                  <li>• 45-minute private session</li>
                  <li>• Emotion-focused, clarity-oriented</li>
                  <li>• No judgements, No Labels</li>
                </ul>
                <p className="text-xs text-slate-600">
                  When you feel stuck in a draining relationship and need a human guide.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-rose-700 group-hover:text-rose-800">
                Book a calm space 
                <ArrowRight className="ml-2 w-5 h-5" />
              </span>
            </Link>
 

            
            
          </div>
        </section>
      </Reveal>

      {/* You can now keep the rest of your sections mostly as-is, 
          minus the duplicated big cards you had before. */}

       <Reveal>
  <section className="relative max-w-6xl mx-auto px-6 py-24 overflow-hidden">
    
    {/* animated aura */}
    <motion.div
      className="absolute inset-0
                 bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.18),transparent_60%),
                     radial-gradient(circle_at_70%_70%,rgba(244,63,94,0.15),transparent_60%)]"
      animate={{ opacity: [0.6, 0.85, 0.6] }}
      transition={{ duration: 10, repeat: Infinity }}
    />

    <div className="relative z-10">
      <h3 className="text-center font-serif text-4xl text-amber-700 mb-4">
        The Four Inner Pillars
      </h3>

      <p className="text-center text-slate-600 max-w-2xl mx-auto mb-16">
        Our work is rooted in the Antahkarna — the four inner faculties through which
        human beings experience, process, and heal relationships.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* MANAS */}
        <Pillar
          title="Manas"
          subtitle="Emotional Mind"
          desc="Stabilising emotional turbulence after heartbreak or relational shock."
          module="7-Day Heartbreak Healing"
          icon="🌊"
          
        />
<Pillar
  title="Buddhi"
  subtitle="Discernment"
  desc="Seeing situations clearly before reacting or deciding."
  module="Explain Me"
  icon="🔍"
/>

<Pillar
  title="Ahamkāra"
  subtitle="Sense of Self"
  desc="Working through identity wounds, attachment, and self-worth."
  module="Counselling"
  icon="🪞"
/>


        {/* CHITTA */}
        <Pillar
          title="Citta"
          subtitle="Stored Patterns"
          desc="Understanding cyclic emotional memory and relational rhythms."
          module="Shakti Rhythm"
          icon="🌺"
          
        />

      </div>
    </div>
  </section>
</Reveal>


      <ClarityFlow />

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
              <li>• You prefer non judgemental healing </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-red-900 mb-4">
              Who this is not for
            </h3>
            <ul className="space-y-2 text-slate-600">
              <li>• Crisis situations or severe mental health distress</li>
              <li>• People looking for instant emotional fixes</li>
              <li>• Therapy replacement</li>
            </ul>
          </div>
        </section>
      </Reveal>

      <div className="absolute inset-0 pointer-events-none">
  <div className="mx-auto h-full w-[2px]
                  bg-gradient-to-b
                  from-transparent
                  via-amber-300/40
                  to-transparent" />
                  <RelationshipInsight /> 
</div>


      <Reveal>
  <section className="max-w-6xl mx-auto px-6 py-24">
    <h3 className="text-center font-serif text-3xl text-rose-700 mb-4">
      Across Generations
    </h3>

    <p className="text-center text-slate-600 max-w-2xl mx-auto mb-16">
      Relationships evolve with time — from duty to awareness, from survival to presence.
      Each generation carries its own emotional language.
    </p>

     {/* Evolution hint */}
    <p className="mt-10 text-center text-m text-amber-700">
      Relationship language gently evolved from <span className="italic">dharma</span> →
      <span className="italic"> sacrifice</span> →
      <span className="italic"> compromise</span> →
      <span className="italic"> connection</span> →
      <span className="italic"> authenticity</span> →
      <span className="italic"> expression</span> →
      <span className="italic"> presence</span>.
    </p>
  

<div className="relative max-w-5xl mx-auto py-16">
  <div className="flex flex-wrap justify-center gap-x-16 gap-y-20">
    {generations.map((gen, index) => (
      <motion.div
        key={gen.name}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08 }}
        style={{ marginTop: gen.offset }}
        className="w-[180px] flex flex-col items-center text-center"
      >
        <div className="w-14 h-14 rounded-full
                        border border-amber-300
                        flex items-center justify-center
                        text-amber-600 mb-3">
          ◯
        </div>

        <p className="font-semibold text-slate-800">
          {gen.name}
        </p>

        <p className="text-xs text-slate-500">
          {gen.years}
        </p>

        <p className="text-xs italic text-slate-500 mb-2">
          {gen.theme}
        </p>

        <span className="text-sm font-medium text-rose-600">
          “{gen.relationWord}”
        </span>
      </motion.div>
    ))}
  </div>
</div>

 

<p className="mt-12 text-center text-sm text-slate-600 max-w-xl mx-auto">
  Time in relationships is not linear.
  What one generation learns, another remembers —
  in new language, with deeper awareness.
</p>


    {/* Bridging presence */}
<div className="mt-10 flex flex-col items-center">
  <motion.div
    className="h-px w-3/4
               bg-gradient-to-r
               from-transparent via-amber-400/60 to-transparent"
    animate={{ opacity: [0.4, 0.8, 0.4] }}
    transition={{ duration: 4, repeat: Infinity }}
  />

  <p className="mt-6 max-w-xl text-center text-sm text-slate-600 leading-relaxed">
    At <span className="font-semibold text-rose-600">The Relationships Lab</span>,
    we hold space for every generation —
    translating emotional wisdom across time,
    so conversations can soften,
    understanding can deepen,
    and relationships can breathe again.
  </p>
</div>


   
  </section>
</Reveal>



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
                <span className="pointer-events-none absolute -top-4 left-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-700 text-xl">
                  &ldquo;
                </span>

                <p className="mt-4 text-slate-800 leading-relaxed">
                  {t.text}
                </p>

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

          <p className="text-center text-sm">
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

