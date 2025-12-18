// components/ClarityFlow.tsx
'use client';

import { motion } from 'framer-motion';
import {
  Waves,
  HeartPulse,
  Brain,
  MessageSquare,
  CheckCircle,
} from 'lucide-react';

const steps = [
  {
    title: 'Emotional Overwhelm',
    subtitle: 'High intensity • confusion • rumination',
    icon: Waves,
    color: 'from-rose-200 to-rose-100',
  },
  {
    title: 'Nervous System Grounding',
    subtitle: 'Safety • breath • regulation',
    icon: HeartPulse,
    color: 'from-amber-200 to-amber-100',
  },
  {
    title: 'Cognitive Reframing',
    subtitle: 'Thought–emotion separation',
    icon: Brain,
    color: 'from-yellow-200 to-yellow-100',
  },
  {
    title: 'Language & Meaning',
    subtitle: 'Clarity • expression • understanding',
    icon: MessageSquare,
    color: 'from-sky-200 to-sky-100',
  },
  {
    title: 'Actionable Clarity',
    subtitle: 'Calm decisions • forward movement',
    icon: CheckCircle,
    color: 'from-emerald-200 to-emerald-100',
  },
];

export function ClarityFlow() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-24">

      {/* HEADING */}
      <h3 className="text-center font-serif text-3xl text-slate-900 mb-16">
        How clarity is restored
      </h3>

      {/* CENTERED FLOW */}
      <div className="flex justify-center">
        <div className="relative space-y-10 flex flex-col items-center">
          {steps.map((step, i) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  ease: 'easeOut',
                  delay: i * 0.1,
                }}
                className="relative flex items-center gap-6 w-full max-w-xl"
              >
                {/* ICON */}
                <div
                  className={`flex-shrink-0 w-14 h-14 rounded-2xl
                  bg-gradient-to-br ${step.color}
                  flex items-center justify-center
                  shadow-sm`}
                >
                  <Icon className="w-6 h-6 text-slate-700" />
                </div>

                {/* TEXT */}
                <div>
                  <h4 className="text-lg font-semibold text-slate-900">
                    {step.title}
                  </h4>
                  <p className="text-sm text-slate-600">
                    {step.subtitle}
                  </p>
                </div>

                {/* CONNECTOR */}
                {i < steps.length - 1 && (
                  <motion.div
                    aria-hidden
                    initial={{ height: 0 }}
                    whileInView={{ height: 40 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      ease: 'easeOut',
                      delay: 0.2,
                    }}
                    className="absolute left-7 top-16 w-px
                    bg-gradient-to-b from-slate-300 to-transparent"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
