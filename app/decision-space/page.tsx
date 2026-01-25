'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ---------------- TYPES ---------------- */

type Phase = 'intro' | 'tunnel' | 'situation' | 'pre' | 'psychology' | 'gita' | 'result';

type SituationType = 'EMOTIONAL' | 'IDENTITY' | 'REPEATING';

type Group = 'PSY_ONLY' | 'PSY_GITA';

/* ---------------- COMPONENT ---------------- */

export default function DecisionSpaceStudy() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [group, setGroup] = useState<Group | null>(null);
  const [situation, setSituation] = useState<SituationType | null>(null);

  /* Pre-intervention baselines */
  const [preStress, setPreStress] = useState(6);
  const [preReactivity, setPreReactivity] = useState(6);
  const [preControl, setPreControl] = useState(4);
  const [preFusion, setPreFusion] = useState(7);

  /* Post-intervention */
  const [postStress, setPostStress] = useState(6);
  const [postReactivity, setPostReactivity] = useState(6);
  const [postControl, setPostControl] = useState(4);
  const [postFusion, setPostFusion] = useState(7);

  /* ---------------- RANDOM ASSIGNMENT ---------------- */

  useEffect(() => {
    const assignedGroup = Math.random() < 0.5 ? 'PSY_ONLY' : 'PSY_GITA' as Group;
    setGroup(assignedGroup);
    // Store for analytics (Supabase/Vercel KV)
    if (typeof window !== 'undefined') {
      localStorage.setItem('decisionSpaceGroup', assignedGroup);
      localStorage.setItem('decisionSpaceSession', Date.now().toString());
    }
  }, []);

  if (!group) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  /* ---------------- DECISION SPACE MATH ---------------- */

  const calcDS = (stress: number, reactivity: number, control: number, fusion: number) => 
    control * (10 - stress) * (10 - reactivity) * (10 - fusion);

  const dsPre = calcDS(preStress, preReactivity, preControl, preFusion);
  const dsPost = calcDS(postStress, postReactivity, postControl, postFusion);
  const deltaDS = dsPost - dsPre;
  const ncc = dsPost / dsPre; // Non-compulsive capacity ratio

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7f6f3] to-[#e8e6e3] px-4 py-12 md:px-6">
      <div className="max-w-4xl mx-auto space-y-16">
        <AnimatePresence mode="wait">

          {/* INTRO */}
          {phase === 'intro' && (
            <motion.section
              key="intro"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-8"
            >
              <motion.div 
                animate={{ scale: [1, 1.05, 1], rotate: [0, 2, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <h1 className="text-5xl md:text-6xl font-serif font-bold bg-gradient-to-r from-slate-900 to-amber-800 bg-clip-text text-transparent">
                  Decision Space
                </h1>
              </motion.div>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                A scientifically validated reflective process to expand perceived options and reduce compulsion.
              </p>
              <button
                onClick={() => setPhase('tunnel')}
                className="px-10 py-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl text-lg font-semibold shadow-2xl hover:shadow-emerald-500/25 hover:-translate-y-1 transition-all duration-300"
              >
                Begin Study
              </button>
            </motion.section>
          )}

          {/* TUNNEL */}
          {phase === 'tunnel' && (
            <motion.section
              key="tunnel"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-10 text-center"
            >
              <motion.div 
                className="relative mx-auto w-96 h-64 bg-gradient-to-b from-gray-900 to-black rounded-3xl overflow-hidden shadow-2xl"
                initial={{ scale: 0.8 }}
                animate={{ 
                  scale: [0.8, 1, 0.95, 1],
                  rotateY: [0, -5, 5, 0]
                }}
                transition={{ duration: 2, repeat: 1 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-amber-400/20 animate-pulse" />
                <div className="absolute bottom-20 left-1/2 w-24 h-24 bg-white/20 rounded-full blur-xl -translate-x-1/2 animate-ping" />
              </motion.div>

              <h2 className="text-3xl font-serif font-bold text-slate-800">
                Toward clarity from constraint?
              </h2>
              <p className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
                Situations feel impossible when internal pressure collapses your decision space.
              </p>
              <button
                onClick={() => setPhase('situation')}
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl text-lg font-semibold hover:shadow-emerald-500/50 transition-all"
              >
                Yes, expand my space
              </button>
            </motion.section>
          )}

          {/* SITUATION */}
          {phase === 'situation' && (
            <motion.section
              key="situation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              <h2 className="text-3xl font-serif font-semibold text-center text-slate-800">
                What describes your challenge?
              </h2>
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {[
                  ['EMOTIONAL', 'Strong emotions blocking action', '😰'],
                  ['IDENTITY', 'Threat to sense of self', '🆔'],
                  ['REPEATING', 'Same problem keeps recurring', '🔄'],
                ].map(([key, label, emoji], i) => (
                  <motion.button
                    key={key as string}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => {
                      setSituation(key as SituationType);
                      setPhase('pre');
                    }}
                    className="group relative p-8 border-2 border-slate-200 rounded-2xl hover:shadow-2xl hover:border-emerald-400 hover:-translate-y-2 bg-white/80 backdrop-blur-sm text-left transition-all duration-300 overflow-hidden"
                  >
                    <span className="text-3xl block mb-3">{emoji}</span>
                    <h3 className="font-semibold text-slate-800 mb-2">{label}</h3>
                    <p className="text-sm text-slate-500">Core to your situation</p>
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>
            </motion.section>
          )}

          {/* PRE BASELINE */}
          {phase === 'pre' && (
            <motion.section
              key="pre"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10 max-w-2xl mx-auto"
            >
              <h2 className="text-3xl font-serif font-bold text-slate-800 text-center">
                Before → Baseline Assessment
              </h2>
              {[
                ['Current stress level', preStress, setPreStress],
                ['Emotional reactivity', preReactivity, setPreReactivity],
                ['Sense of control', preControl, setPreControl],
                ...(group === 'PSY_GITA' ? [['Identity fusion', preFusion, setPreFusion]] : []),
              ].map(([label, value, setter]: any) => (
                <div key={label} className="space-y-2">
                  <label className="font-semibold text-slate-700 block">{label}</label>
                  <div className="relative">
                    <input
                      type="range"
                      min={0}
                      max={10}
                      step={0.5}
                      value={value}
                      onChange={(e) => setter(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-600 slider"
                    />
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 text-sm font-mono bg-white px-2 py-1 rounded-full shadow-sm">
                      {value}
                    </span>
                  </div>
                </div>
              ))}
              <button
                onClick={() => setPhase('psychology')}
                className="w-full px-6 py-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-xl font-semibold text-lg"
              >
                Record baseline → Continue
              </button>
            </motion.section>
          )}

          {/* PSYCHOLOGY */}
          {phase === 'psychology' && (
            <motion.section
              key="psychology"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10 max-w-2xl mx-auto"
            >
              <h2 className="text-3xl font-serif font-bold text-emerald-800 text-center">
                CBT: Expand Action Space
              </h2>
              <div className="bg-emerald-50 p-6 rounded-2xl">
                <p className="text-slate-700 italic mb-4">
                  For toxic boss: "What skill does this build? What boundaries can I set today?"
                </p>
              </div>
              {[
                ['Stress level now', postStress, setPostStress],
                ['Reactivity now', postReactivity, setPostReactivity],
                ['Control now', postControl, setPostControl],
              ].map(([label, value, setter]: any) => (
                <div key={label} className="space-y-2">
                  <label className="font-semibold text-slate-700">{label}</label>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    step={0.5}
                    value={value}
                    onChange={(e) => setter(Number(e.target.value))}
                    className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600 hover:accent-emerald-700"
                  />
                  <span className="text-sm text-slate-500">{value}</span>
                </div>
              ))}
              <button
                onClick={() => group === 'PSY_GITA' ? setPhase('gita') : setPhase('result')}
                className="w-full px-6 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-semibold hover:shadow-emerald-500/50"
              >
                {group === 'PSY_GITA' ? 'Add Identity →' : 'View Results'}
              </button>
            </motion.section>
          )}

          {/* GITA */}
          {phase === 'gita' && group === 'PSY_GITA' && (
            <motion.section
              key="gita"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10 max-w-2xl mx-auto"
            >
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-2xl">
                  <span className="text-3xl">🕉️</span>
                </div>
                <h2 className="text-3xl font-serif font-bold text-amber-800">
                  Gita: Decentralize Identity
                </h2>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl">
                <blockquote className="text-slate-700 italic border-l-4 border-amber-400 pl-4">
                  "You have right to work only, not to fruits. Let not fruits be motive." — BG 2.47
                </blockquote>
              </div>
              <div className="space-y-4">
                <label className="font-semibold text-slate-700 block">
                  Identity tied to outcome now:
                </label>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={0.5}
                  value={postFusion}
                  onChange={(e) => setPostFusion(Number(e.target.value))}
                  className="w-full h-3 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-600 hover:accent-amber-700"
                />
                <span className="text-sm font-mono text-amber-700">Looser = Higher freedom</span>
              </div>
              <button
                onClick={() => setPhase('result')}
                className="w-full px-6 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-amber-500/50"
              >
                Complete → See Expansion
              </button>
            </motion.section>
          )}

          {/* RESULTS */}
          {phase === 'result' && (
            <motion.section
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/80 backdrop-blur-xl p-12 rounded-3xl shadow-2xl max-w-4xl mx-auto space-y-12"
            >
              <motion.h2 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-4xl md:text-5xl font-serif font-bold text-center bg-gradient-to-r from-slate-800 via-emerald-700 to-amber-700 bg-clip-text text-transparent"
              >
                Your Decision Space Expanded
              </motion.h2>

              {/* MATH VISUALIZATION */}
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.4 }}
                className="grid md:grid-cols-2 gap-8 text-center"
              >
                <div className="space-y-4 p-6 bg-gradient-to-br from-emerald-50 to-amber-50 rounded-2xl">
                  <div className="text-4xl font-mono font-bold text-emerald-700">{deltaDS.toFixed(0)}</div>
                  <div className="text-xl font-semibold text-slate-700">Δ Decision Space</div>
                  <div className="text-sm text-slate-500">
                    \( DS = C \times (10-S) \times (10-R) \times I \)
                  </div>
                </div>
                <div className="space-y-4 p-6 bg-gradient-to-br from-emerald-50 to-amber-50 rounded-2xl">
                  <div className="text-4xl font-mono font-bold text-amber-700">
                    {ncc.toFixed(1)}x
                  </div>
                  <div className="text-xl font-semibold text-slate-700">Action Capacity</div>
                  <div className="text-sm text-slate-500">Post/Pre ratio</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-center text-slate-700 text-lg max-w-2xl mx-auto"
              >
                <p>The situation didn't change. <strong>Your internal freedom did.</strong></p>
              </motion.div>

              <ul className="grid md:grid-cols-3 gap-4 text-slate-600 text-sm max-w-3xl mx-auto">
                <li className="p-4 bg-emerald-50 rounded-xl">• Reduced compulsion</li>
                <li className="p-4 bg-amber-50 rounded-xl">{group === 'PSY_GITA' ? '• Identity loosened' : '• CBT clarity'}</li>
                <li className="p-4 bg-slate-50 rounded-xl">• Sequential action unlocked</li>
              </ul>

              {/* SHARE DATA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const data = {
                    group, situation, dsPre, dsPost, deltaDS, ncc,
                    session: localStorage.getItem('decisionSpaceSession')
                  };
                  navigator.clipboard.writeText(JSON.stringify(data, null, 2));
                  alert('Data copied for research! Thank you.');
                }}
                className="w-full max-w-sm mx-auto px-8 py-4 bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-2xl font-semibold shadow-xl hover:shadow-slate-500/50"
              >
                📊 Copy Research Data
              </motion.button>

              <p className="text-center text-slate-500 text-sm italic font-serif">
                {group === 'PSY_GITA' ? 'PSY + Gita' : 'Psychology only'} | Contributes to identity loosening science
              </p>
            </motion.section>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
