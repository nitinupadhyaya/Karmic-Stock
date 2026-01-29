'use client';

import { motion } from 'framer-motion';

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7f6f3] to-[#e8e6e3] px-6 py-12">
      <div className="max-w-5xl mx-auto space-y-20">

        <header className="text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-serif font-bold bg-gradient-to-r from-slate-800 to-amber-700 bg-clip-text text-transparent"
          >
            Case Studies
          </motion.h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Not diagnoses. Not success stories. 
            <br className="md:hidden" />
            <span className="font-semibold text-slate-800">Mechanisms revealed:</span> How constraints collapse action space — and dharma restores it quietly.
          </p>
        </header>

        {/* Case 1: Control */}
        <CaseCardSimple
          title="Control as safety"
          situation="Woman unheard in childhood → finds safety in perfect order and repetition."
          constraints={['Identity fused with order', 'Fear of emotional chaos', 'Attachment to control']}
          dharma="Small actions without perfect order or explanation."
        />

        {/* Case 1: Control - SPECIAL FORMAT */}
<motion.section
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="bg-gradient-to-br from-white/90 via-slate-50/50 to-emerald-50/50 backdrop-blur-xl rounded-3xl p-10 md:p-12 border border-slate-200/50 shadow-2xl overflow-hidden"
>
  <div className="relative">
    {/* Animated background elements */}
    <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-emerald-300/20 to-slate-300/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4" />
    <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-slate-200/30 to-transparent rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />

    <div className="relative z-10 max-w-4xl mx-auto space-y-8 md:space-y-12">
      
      {/* Quote Block */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-r from-slate-900/95 to-slate-800/95 text-white p-8 md:p-12 rounded-2xl shadow-2xl"
      >
        <p className="text-lg md:text-xl leading-relaxed [&>br]:hidden md:[&>br]:block">
          “Bipolar mother growing up. No one heard me. Now I clean endlessly — it's my <strong>control</strong>. 
          I narrate my divorce, past pain. Stuck in live-in 3+ years. Spendthrift, financially dependent. 
          <strong>Hurt easily, but good soul.</strong>”
        </p>
        <div className="mt-6 pt-6 border-t border-white/20 italic text-sm opacity-90">
          — Woman seeking safety
        </div>
      </motion.div>

      {/* Diagnosis */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="text-center"
      >
        <div className="inline-block px-8 py-4 bg-emerald-100 border-4 border-emerald-200 rounded-2xl font-mono font-bold text-2xl text-emerald-800 shadow-lg">
          ✅ Survival strategy → Now a cage
          <div className="text-sm mt-1 font-normal opacity-75">
            RIGIDITY IN ACTION SPACE
          </div>
        </div>
      </motion.div>

      {/* Constraints Table */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="overflow-x-auto"
      >
        <table className="w-full bg-white/80 rounded-2xl shadow-xl border border-slate-200/50">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-emerald-50">
              <th className="p-4 text-left font-semibold text-slate-700 border-r border-slate-200">Constraint</th>
              <th className="p-4 text-right font-semibold text-slate-700">Manifestation</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Fear', 'Future plans = abandonment risk'],
              ['Uncertainty', 'Disorder feels unsafe'],
              ['Identity', '"I am the survivor who controls"'],
              ['Attachment', 'Order = safety'],
              ['Duty', '"I must manage environment"'],
              ['Fatigue', 'Agency feels exhausting']
            ].map(([constraint, manifest], i) => (
              <motion.tr 
                key={constraint}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="hover:bg-slate-50/50 border-t border-slate-100"
              >
                <td className="p-4 font-bold text-slate-800">{constraint}</td>
                <td className="p-4 text-slate-600 italic">{manifest}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Action Asymmetry */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="grid md:grid-cols-2 gap-8 p-8 bg-gradient-to-r from-emerald-50 to-slate-50 rounded-3xl border-2 border-emerald-200/50"
      >
        <div>
          <div className="text-2xl font-serif font-bold text-emerald-700 mb-4">🟢 Easy Actions</div>
          <ul className="space-y-2 text-slate-600">
            <li>• Clean obsessively</li>
            <li>• Groom extensively</li>
            <li>• Narrate past pain</li>
            <li>• Stay present, dependent</li>
          </ul>
        </div>
        <div>
          <div className="text-2xl font-serif font-bold text-slate-700 mb-4">🔴 Impossible Actions</div>
          <ul className="space-y-2 text-slate-600">
            <li>• Plan long-term future</li>
            <li>• Financial autonomy</li>
            <li>• Reciprocal sharing</li>
            <li>• Tolerate disorder</li>
          </ul>
        </div>
      </motion.div>

      {/* Framework Reversal */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="grid md:grid-cols-2 gap-8 text-center"
      >
        <div>
          <div className="text-3xl font-serif font-bold text-slate-800 mb-2">Therapy Labels ↓</div>
          <div className="space-y-1 text-sm text-slate-600 bg-slate-100 p-4 rounded-xl">
            <div>"Control issues / Trauma"</div>
            <div className="text-xs opacity-75">"Fix independence"</div>
          </div>
        </div>
        <div>
          <div className="text-3xl font-serif font-bold text-emerald-700 mb-2">App Approach ↑</div>
          <div className="space-y-1 text-sm text-emerald-600 bg-emerald-50 p-4 rounded-xl font-mono">
            <div>Actions (easy/hard)</div>
            <div>↓ Constraints named</div>
            <div>↓ Detachment slider</div>
            <div>↓ Small dharmic moves</div>
          </div>
        </div>
      </motion.div>

      {/* Dharma */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        className="text-center p-8 bg-gradient-to-r from-emerald-50 to-slate-50 rounded-3xl border-2 border-emerald-200/50"
      >
        <h3 className="text-2xl font-serif font-bold text-slate-800 mb-6">
          App's Gentle Entry:
        </h3>
        <div className="max-w-2xl mx-auto space-y-4 text-lg text-slate-700">
          <div className="p-6 bg-white/80 rounded-2xl shadow-sm border-l-4 border-emerald-400">
            "How tightly is safety fused to order right now?"
          </div>
          <div className="p-6 bg-white/80 rounded-2xl shadow-sm border-l-4 border-slate-400">
            One future conversation without deciding.
          </div>
          <div className="p-6 bg-white/80 rounded-2xl shadow-sm border-l-4 border-emerald-400">
            One hour of tolerated disorder.
          </div>
        </div>
      </motion.div>

    </div>
  </div>
</motion.section>



        {/* Case 2: Analysis */}
        <CaseCardSimple
          title="Analysis paralysis"
          situation="Capable individual trapped in endless planning, no movement."
          constraints={['Intolerance of uncertainty', 'Fear of irreversible choice']}
          dharma="Action taken before clarity arrives."
        />

        {/* Case 3: Student GPA/Ambition - SPECIAL */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-white/90 via-slate-50/50 to-amber-50/50 backdrop-blur-xl rounded-3xl p-10 md:p-12 border border-slate-200/50 shadow-2xl overflow-hidden"
        >
          <div className="relative">
            {/* Animated background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-300/20 to-amber-300/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/4" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-slate-200/30 to-transparent rounded-full blur-3xl translate-x-1/4 -translate-y-1/2" />

            <div className="relative z-10 max-w-4xl mx-auto space-y-8 md:space-y-12">
              
              {/* Quote Block */}
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-r from-slate-900/95 to-slate-800/95 text-white p-8 md:p-12 rounded-2xl shadow-2xl"
              >
                <p className="text-lg md:text-xl leading-relaxed [&>br]:hidden md:[&>br]:block">
                  “I applied for online masters but I’m in <strong>dilemma</strong>. My GPA is low. I’m 
                  <strong>overtly ambitious</strong> about good colleges abroad, ending up in a good place. 
                  University blamed me. MBA or MTech? < strong>Confusion everywhere.</strong>”
                </p>
                <div className="mt-6 pt-6 border-t border-white/20 italic text-sm opacity-90">
                  — Ambitious Student
                </div>
              </motion.div>

              {/* Diagnosis */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-center"
              >
                <div className="inline-block px-8 py-4 bg-amber-100 border-4 border-amber-200 rounded-2xl font-mono font-bold text-2xl text-amber-800 shadow-lg">
                  ❌ NOT information or intelligence problem
                  <div className="text-sm mt-1 font-normal opacity-75">
                    COLLAPSE OF ACTION SPACE
                  </div>
                </div>
              </motion.div>

              {/* Identity Table */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="overflow-x-auto"
              >
                <table className="w-full bg-white/80 rounded-2xl shadow-xl border border-slate-200/50">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100">
                      <th className="p-4 text-left font-semibold text-slate-700 border-r border-slate-200">Action</th>
                      <th className="p-4 text-right font-semibold text-slate-700">Identity Cost I(a)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Apply top-tier abroad', 'Low'],
                      ['MBA/MTech confusion', 'Medium'],
                      ['Mid-tier university', 'High'],
                      ['Delay 1 year', 'Very High'],
                      ['Online masters (current)', 'Very High'],
                      ['Accept GPA limits', 'Extreme']
                    ].map(([action, cost], i) => (
                      <motion.tr 
                        key={action}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="hover:bg-slate-50/50 border-t border-slate-100"
                      >
                        <td className="p-4 font-medium text-slate-700">{action}</td>
                        <td className="p-4 text-right">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            cost.includes('Low') ? 'bg-emerald-100 text-emerald-800' :
                            cost.includes('Medium') ? 'bg-amber-100 text-amber-800' :
                            cost.includes('High') ? 'bg-orange-100 text-orange-800' : 
                            'bg-red-100 text-red-800'
                          }`}>
                            {cost}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>

              {/* Framework Reversal */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="grid md:grid-cols-2 gap-8 text-center"
              >
                <div>
                  <div className="text-3xl font-serif font-bold text-slate-800 mb-2">Typical ↓</div>
                  <div className="space-y-1 text-sm text-slate-600 bg-slate-100 p-4 rounded-xl">
                    <div>Situation → Category → Logic</div>
                    <div className="text-xs opacity-75">"Career problem → Pros/Cons"</div>
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-serif font-bold text-emerald-700 mb-2">Ours ↑</div>
                  <div className="space-y-1 text-sm text-emerald-600 bg-emerald-50 p-4 rounded-xl font-mono">
                    <div>Situation</div>
                    <div>↓ Actions (impossible?)</div>
                    <div>↓ Constraints</div>
                    <div>↓ Emergent domains</div>
                  </div>
                </div>
              </motion.div>

              {/* Dharma */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                className="text-center p-8 bg-gradient-to-r from-amber-50 to-emerald-50 rounded-3xl border-2 border-amber-200/50"
              >
                <h3 className="text-2xl font-serif font-bold text-slate-800 mb-4">
                  Gita Unlocks:
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  {[
                    'Action ≠ Identity',
                    'Outcome ≠ Self',
                    'Competence honestly',
                    'Learning > Image'
                  ].map((principle, i) => (
                    <div key={principle} className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      {principle}
                    </div>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
}

function CaseCardSimple({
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
      className="p-8 md:p-10 rounded-3xl bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 space-y-6 group"
    >
      <h2 className="text-2xl md:text-3xl font-serif font-bold bg-gradient-to-r from-slate-800 to-slate-700 bg-clip-text text-transparent group-hover:from-emerald-700 group-hover:to-amber-700 transition-all">
        {title}
      </h2>
      <p className="text-lg text-slate-600 leading-relaxed">{situation}</p>
      <div>
        <p className="font-semibold text-slate-700 mb-3 text-lg">Dominant constraints</p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-600">
          {constraints.map(c => (
            <li key={c} className="pl-4 relative before:absolute before:left-0 before:w-2 before:h-2 before:bg-slate-400 before:rounded-full before:-translate-x-3">
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className="pt-6 border-t border-slate-200">
        <p className="text-lg font-serif italic text-slate-700 bg-gradient-to-r from-emerald-600/20 to-amber-500/20 p-4 rounded-xl">
          {dharma}
        </p>
      </div>
    </motion.div>
  );
}
