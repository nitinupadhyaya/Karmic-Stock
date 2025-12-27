'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Sparkles,
  Brain,
  Compass,
  Layers,
  Activity,
  Bot,
  ArrowRight
} from 'lucide-react';

export default function HowSankalpaWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-16">

        {/* Breadcrumb */}
        <div className="text-xs md:text-sm text-slate-500 flex flex-col md:flex-row md:justify-between gap-2">
          <span>The Relationships Lab</span>
          <span>Indian Knowledge Systems · Psychology · AI</span>
        </div>

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_24px_80px_rgba(15,23,42,0.12)] border border-amber-100/70 relative overflow-hidden text-center"
        >
          <div className="absolute -top-24 -right-20 w-64 h-64 bg-amber-200/25 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-24 w-72 h-72 bg-rose-200/20 rounded-full blur-3xl" />

          <div className="relative z-10 space-y-6">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              How Sankalpa Actually Works
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto">
              A grounded explanation of manifestation — through psychology, Karma theory,
              and an AI-guided journey that reduces inner friction instead of promising miracles.
            </p>
          </div>
        </motion.section>

        {/* Section 1 */}
        <Section
          icon={<Sparkles className="w-8 h-8 text-amber-600" />}
          title="Why manifestation became popular"
        >
          <p>
            Popular books like <em>The Secret</em> suggested that thoughts shape reality —
            that what we focus on, we attract. This idea resonated deeply because it points
            to a real psychological truth:
          </p>
          <p className="font-semibold text-slate-800">
            What we repeatedly attend to, we gradually move toward.
          </p>
          <p>
            Modern psychology supports parts of this through attention filtering,
            expectation effects, and identity-driven behaviour.
            <br /><br />
            But most manifestation teachings over-emphasise desire and visualisation —
            while ignoring emotional resistance, inner contradiction, and inconsistent action.
          </p>
        </Section>

        {/* Section 2 */}
        <Section
          icon={<Brain className="w-8 h-8 text-amber-600" />}
          title="Why positive thinking often backfires"
        >
          <p>
            Many people unknowingly enter this loop:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Set a strong intention</li>
            <li>Feel motivated briefly</li>
            <li>Fall out of alignment in daily life</li>
            <li>Experience guilt or self-blame</li>
            <li>Abandon the practice entirely</li>
          </ul>
          <p>
            This happens not because manifestation is false —
            but because <strong>desire alone cannot override misalignment</strong>.
          </p>
        </Section>

        {/* Section 3 */}
        <Section
          icon={<Layers className="w-8 h-8 text-amber-600" />}
          title="Karma theory (reframed correctly)"
        >
          <p className="font-semibold">
            Karma is not fate. Karma is not reward or punishment.
            <br />
            Karma is alignment feedback.
          </p>
          <p>
            In Indian philosophy, action operates at three levels:
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <MiniCard title="Thought Karma">
              Repeated inner narratives and mental habits.
            </MiniCard>
            <MiniCard title="Speech Karma">
              What we say aloud or internally — reinforcing identity.
            </MiniCard>
            <MiniCard title="Action Karma">
              What we repeatedly do, even in small ways.
            </MiniCard>
          </div>

          <p className="mt-6">
            Inner friction arises when these three are not aligned.
            When they are aligned, momentum emerges naturally.
          </p>
        </Section>

        {/* Section 4 */}
        <Section
          icon={<Compass className="w-8 h-8 text-amber-600" />}
          title="Sankalpa: the missing bridge"
        >
          <p>
            A Sankalpa is not a wish or demand.
            <br />
            It is an inner resolve about <strong>how you choose to show up</strong>,
            independent of outcomes.
          </p>
          <p>
            This subtle shift removes pressure, reduces anxiety,
            and shifts focus from controlling outcomes to cultivating identity.
          </p>
        </Section>

        {/* Section 5 */}
        <Section
          icon={<Activity className="w-8 h-8 text-amber-600" />}
          title="What actually drives manifestation"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <MiniCard title="Attention Filtering">
              Intent trains what you notice and ignore.
            </MiniCard>
            <MiniCard title="Identity Reinforcement">
              Sankalpa shapes who you are becoming.
            </MiniCard>
            <MiniCard title="Behavioural Consistency">
              Alignment reduces self-sabotage.
            </MiniCard>
            <MiniCard title="Emotional Regulation">
              Less conflict creates steadier energy.
            </MiniCard>
          </div>
        </Section>

        {/* Section 6 */}
        <Section
          icon={<Bot className="w-8 h-8 text-amber-600" />}
          title="Where AI fits (and where it doesn’t)"
        >
          <p>
            AI in this app does not predict outcomes or guarantee success.
            It acts as a reflective guide —
            helping users notice patterns, refine Sankalpa,
            and gently highlight misalignment without judgment.
          </p>
        </Section>

        {/* Section 7 */}
        <Section
          icon={<ArrowRight className="w-8 h-8 text-amber-600" />}
          title="The user journey"
        >
          <ol className="list-decimal list-inside space-y-2">
            <li>Clarify a vision</li>
            <li>Refine a grounded Sankalpa with AI</li>
            <li>Reflect on thought, speech, and action karma</li>
            <li>Notice alignment and friction patterns</li>
            <li>Build steadiness and clarity over time</li>
          </ol>
        </Section>

                {/* Section 1 */}
        <Section
          icon={<Sparkles className="w-8 h-8 text-amber-600" />}
          title="Why manifestation became popular"
        >
          <p>
            Popular books like <em>The Secret</em> suggested that thoughts shape reality —
            that what we focus on, we attract. This idea resonated deeply because it points
            to a real psychological truth:
          </p>
          <p className="font-semibold text-slate-800">
            What we repeatedly attend to, we gradually move toward.
          </p>
          <p>
            Modern psychology supports parts of this through attention filtering,
            expectation effects, and identity-driven behaviour.
            <br /><br />
            But most manifestation teachings over-emphasise desire and visualisation —
            while ignoring emotional resistance, inner contradiction, and inconsistent action.
          </p>
        </Section>

        {/* NEW SECTION: Sankalpa vs Law of Attraction */}
        <Section
          icon={<Compass className="w-8 h-8 text-amber-600" />}
          title="Sankalpa vs Law of Attraction"
        >
          <p>
            Many people discover Sankalpa after encountering the Law of Attraction.
            While they may sound similar, they operate through very different mechanisms.
          </p>

          <div className="overflow-x-auto mt-6">
            <table className="w-full border border-amber-100 rounded-2xl overflow-hidden text-sm md:text-base">
              <thead className="bg-amber-50 text-slate-800">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Aspect</th>
                  <th className="px-4 py-3 text-left font-semibold">Sankalpa</th>
                  <th className="px-4 py-3 text-left font-semibold">Law of Attraction</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr className="border-t">
                  <td className="px-4 py-3">Primary focus</td>
                  <td className="px-4 py-3">Alignment of identity and action</td>
                  <td className="px-4 py-3">Attracting desired outcomes</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-3">Role of thought</td>
                  <td className="px-4 py-3">Observed and refined</td>
                  <td className="px-4 py-3">Emphasised and amplified</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-3">Handling resistance</td>
                  <td className="px-4 py-3">Integrated as feedback</td>
                  <td className="px-4 py-3">Often bypassed or reframed</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-3">Action</td>
                  <td className="px-4 py-3">Central (karma)</td>
                  <td className="px-4 py-3">Secondary or optional</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-3">Failure or delay</td>
                  <td className="px-4 py-3">Seen as misalignment data</td>
                  <td className="px-4 py-3">Can feel like personal fault</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-6">
            Sankalpa does not assume that the universe responds to thoughts alone.
            It assumes life responds to coherent patterns of perception, choice,
            and behaviour over time — what Indian philosophy describes as <em>karma</em>.
          </p>

          <p>
            Practices associated with the Law of Attraction can increase optimism
            and emotional regulation, which is why many people experience short-term benefits.
            Sankalpa builds on this — without requiring suppression of doubt or discomfort.
          </p>
        </Section>


        {/* Disclaimer */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-amber-50 border border-amber-100 rounded-3xl p-6 text-sm text-slate-700"
        >
          This app does not promise control over life outcomes.
          It offers something quieter but reliable —
          reduced inner friction and increased clarity.
        </motion.section>

        {/* Back */}
        <div className="text-center">
          <Link
            href="/sankalpa"
            className="inline-flex px-8 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 
            text-white rounded-3xl font-serif font-bold shadow-2xl hover:scale-[1.03] transition"
          >
           Ready to try Karma Aligned Manifestation Journey?
          </Link>
        </div>

      </div>
    </div>
  );
}

/* ---------- Helpers ---------- */

function Section({
  icon,
  title,
  children
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)] border border-amber-100/70 space-y-6"
    >
      <div className="flex items-center gap-3">
        {icon}
        <h2 className="font-serif text-2xl md:text-3xl text-slate-900 font-bold tracking-tight">
          {title}
        </h2>
      </div>
      <div className="text-base md:text-lg text-slate-700 leading-relaxed space-y-4">
        {children}
      </div>
    </motion.section>
  );
}

function MiniCard({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-amber-50 border border-amber-100 rounded-3xl p-6 shadow-sm space-y-2">
      <h4 className="font-semibold text-slate-900">{title}</h4>
      <p className="text-sm text-slate-700">{children}</p>
    </div>
  );
}
