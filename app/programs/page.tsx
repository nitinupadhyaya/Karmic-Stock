'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const plans = [
  {
    name: 'Free Starter',
    price: '₹0',
    tagline: 'Week 1 to stabilise the storm.',
    highlight: false,
    features: [
      'Access to Week 1 lessons',
      'Daily check-ins (text + scales)',
      'Basic progress tracking',
    ],
    cta: 'Start Free',
    href: '/auth',
  },
  {
    name: 'Core Lab',
    price: '₹399',
    tagline: 'Full 4‑week breakup recovery journey.',
    highlight: true,
    features: [
      'All 4 weeks unlocked',
      'AI wisdom coach insights',
      'Meditations + journaling prompts',
      'Progress reports & urge trends',
    ],
    cta: 'Unlock Core Lab',
    href: 'https://rzp.io/l/ecyMsOfAA4',
  },
  {
    name: 'Premium + 1‑1',
    price: '₹999',
    tagline: 'For those who want extra support.',
    highlight: false,
    features: [
      'Everything in Core Lab',
      '1× 45‑min 1‑1 counsellor call',
      'Priority WhatsApp/email support',
    ],
    cta: 'Go Premium',
    href: 'https://rzp.io/l/ecyMsOfAA4',
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24 space-y-12">
        <div className="text-center space-y-4">
          <p className="inline-flex items-center px-5 py-2 rounded-full bg-emerald-50 text-emerald-800 text-xs md:text-sm font-semibold tracking-wide border border-emerald-100">
            Simple pricing · Lifetime access
          </p>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-slate-900 tracking-tight">
            Choose your Recovery Path
          </h1>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
            Start free. When you are ready, unlock AI insights and 1‑1 guidance without monthly subscriptions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative bg-white/90 backdrop-blur-2xl rounded-3xl p-8 shadow-[0_20px_70px_rgba(15,23,42,0.10)] border ${
                plan.highlight ? 'border-amber-400' : 'border-amber-100/70'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-white text-xs font-semibold shadow-lg">
                  Most chosen
                </div>
              )}
              <div className="space-y-3 mb-6">
                <h2 className="font-serif text-xl md:text-2xl text-slate-900 font-bold tracking-tight">
                  {plan.name}
                </h2>
                <p className="text-sm text-slate-600">{plan.tagline}</p>
              </div>
              <div className="mb-6">
                <span className="text-3xl md:text-4xl font-black text-slate-900">
                  {plan.price}
                </span>
                {plan.name !== 'Free Starter' && (
                  <span className="text-sm text-slate-500 ml-1">· lifetime</span>
                )}
              </div>
              <ul className="space-y-2 text-sm md:text-base text-slate-700 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={`block text-center px-5 py-3 rounded-2xl text-sm md:text-base font-semibold transition ${
                  plan.highlight
                    ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white shadow-xl hover:shadow-2xl hover:scale-[1.03]'
                    : 'bg-white text-amber-800 border border-amber-200 hover:bg-amber-50'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center text-xs md:text-sm text-slate-500">
          7‑day trial stays free. Upgrade only if you feel a real shift by Week 2.
        </div>
      </div>
    </div>
  );
}
