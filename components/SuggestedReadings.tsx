'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const readings = [
  {
    tag: 'Overthinking',
    title: 'Why your mind keeps replaying one conversation',
    excerpt:
      'A grounded look at why unresolved emotional moments loop in the mind, and what helps you settle them.',
    href: '/blog/Case-Study-Digital-Gurleen',
  },
  {
    tag: 'Clarity',
    title: 'Facts vs interpretations after a difficult conversation',
    excerpt:
      'How to separate what was actually said from the story your mind builds afterward.',
    href: '/blog/Case-Study-Empathy-Gurleen',
  },
  {
    tag: 'Closure',
    title: 'When closure doesn’t come, what helps instead',
    excerpt:
      'What to do when the other person never explains, returns, or resolves what happened.',
    href: '/blog/Paradoxical-Intention-Manifestation',
  },
];

export default function SuggestedReadings() {
  return (
    <section className="max-w-5xl mx-auto px-6 pb-24">
      <div className="rounded-[2rem] border border-amber-200/40 bg-white/75 backdrop-blur-xl p-8 md:p-10 shadow-sm">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Read first
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-slate-900">
            Not ready to talk yet?
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Start with a grounded read on overthinking, emotional loops, and difficult conversations.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {readings.map((post, index) => (
            <motion.div
              key={post.href}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Link
                href={post.href}
                className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-700">
                  {post.tag}
                </p>

                <h3 className="mt-3 text-xl font-semibold leading-snug text-slate-900 transition group-hover:text-rose-700">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-6">
                  <span className="inline-flex items-center text-sm font-semibold text-amber-700">
                    Read article
                    <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-800 transition hover:bg-amber-100"
          >
            Explore all readings
          </Link>
        </div>
      </div>
    </section>
  );
}