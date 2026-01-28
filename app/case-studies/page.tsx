'use client';

import { motion } from 'framer-motion';

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7f6f3] to-[#e8e6e3] px-6 py-12">
      <div className="max-w-5xl mx-auto space-y-16">

        <header className="text-center space-y-4">
          <h1 className="text-4xl font-serif font-bold text-slate-800">
            Case studies
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            These are not diagnoses or success stories.  
            They show how inner constraints shape action — and how dharma re-enters quietly.
          </p>
        </header>

        {/* Case 1 */}
        <CaseCard
          title="Control as safety"
          situation="A woman who grew up unheard finds control through cleanliness and repetition."
          constraints={[
            'Identity fused with order',
            'Fear of emotional chaos',
            'Attachment to control'
          ]}
          dharma="Small actions done without perfect order or explanation."
        />

        {/* Case 2 */}
        <CaseCard
          title="Analysis paralysis"
          situation="A capable individual stuck in endless planning without movement."
          constraints={[
            'Intolerance of uncertainty',
            'Fear of irreversible choice'
          ]}
          dharma="Action taken before clarity arrives."
        />
      </div>
    </div>
  );
}

function CaseCard({
  title,
  situation,
  constraints,
  dharma
}: {
  title: string;
  situation: string;
  constraints: string[];
  dharma: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-8 rounded-3xl bg-white/80 border border-slate-200 space-y-6"
    >
      <h2 className="text-2xl font-serif font-bold text-slate-800">
        {title}
      </h2>

      <p className="text-slate-600">{situation}</p>

      <div>
        <p className="font-semibold text-slate-700 mb-2">
          Dominant constraints
        </p>
        <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
          {constraints.map(c => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <p className="text-sm text-slate-700 italic">
        Dharmic orientation: {dharma}
      </p>
    </motion.div>
  );
}