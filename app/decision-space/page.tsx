'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

const supabase = createClientComponentClient();

/* ---------------- TYPES ---------------- */

type Phase =
  | 'intro'
  | 'anchor'
  | 'psychology'
  | 'gita'
  | 'actions'
  | 'explain'
  | 'result';

type ActionSet = {
  ignore: boolean;
  neutralReply: boolean;
  clarify: boolean;
  assertBoundary: boolean;
  document: boolean;
  seekMediation: boolean;
  planExit: boolean;
  mentalDetach: boolean;
};

/* ---------------- COMPONENT ---------------- */

export default function DecisionSpaceTool() {
  const [phase, setPhase] = useState<Phase>('intro');

  /* Psychology (state regulation) */
  const [stress, setStress] = useState(7);
  const [reactivity, setReactivity] = useState(7);
  const [control, setControl] = useState(3);
  const [recovery, setRecovery] = useState(6);

  /* Gita (identity fusion) */
  const [personalization, setPersonalization] = useState(8);
  const [roleFusion, setRoleFusion] = useState(8);
  const [egoThreat, setEgoThreat] = useState(7);

  /* Action space */
  const [actions, setActions] = useState<ActionSet>({
    ignore: false,
    neutralReply: false,
    clarify: false,
    assertBoundary: false,
    document: false,
    seekMediation: false,
    planExit: false,
    mentalDetach: false,
  });

  /* ---------------- CALCULATIONS ---------------- */

  const psychologyScore =
    (10 - stress) +
    (10 - reactivity) +
    control +
    (10 - recovery);

  const gitaScore =
    (10 - personalization) +
    (10 - roleFusion) +
    (10 - egoThreat);

  const actionCount = Object.values(actions).filter(Boolean).length;

  /* ---------------- SUBMIT ---------------- */

  const saveSession = async () => {
    await supabase.from('decision_space_sessions').insert({
      stress,
      reactivity,
      perceived_control: control,
      recovery_latency: recovery,
      personalization,
      role_fusion: roleFusion,
      ego_threat: egoThreat,
      psychology_score: psychologyScore,
      gita_score: gitaScore,
      action_space_size: actionCount,
    });
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50 px-6 py-16">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* INTRO */}
        {phase === 'intro' && (
          <section className="text-center space-y-6">
            <h1 className="text-3xl font-serif font-bold">
              Decision Space Expansion
            </h1>

            <p className="text-slate-600 max-w-2xl mx-auto">
              A short, research-grounded self-reflection combining
              modern psychology and the Bhagavad Gita.
            </p>

            <p className="italic text-slate-500 text-sm">
              This is not therapy or diagnosis.
            </p>

            <button
              onClick={() => setPhase('anchor')}
              className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-semibold shadow-lg"
            >
              Begin
            </button>
          </section>
        )}

        {/* ANCHOR */}
        {phase === 'anchor' && (
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Grounding the Situation
            </h2>

            <p className="text-slate-700">
              Think of a recent moment when your boss criticised you,
              sent a sharp message, or made a comment that stayed
              with you longer than it should have.
            </p>

            <p className="text-slate-600">
              Most people experience stress, anger, or self-doubt
              in such moments. This exercise examines how that
              moment narrows or expands your available responses.
            </p>

            <button
              onClick={() => setPhase('psychology')}
              className="px-6 py-3 bg-slate-800 text-white rounded-xl"
            >
              Continue
            </button>
          </section>
        )}

        {/* PSYCHOLOGY */}
        {phase === 'psychology' && (
          <section className="space-y-8">
            <h2 className="text-2xl font-semibold">
              Nervous System & Emotional Load
            </h2>

            <p className="text-slate-600">
              When this incident happened…
            </p>

            {[
              ['My body felt tense or on edge', stress, setStress],
              ['My emotions reacted faster than I wanted', reactivity, setReactivity],
              ['I felt I had some control over my response', control, setControl],
              ['It took me a long time to mentally recover', recovery, setRecovery],
            ].map(([label, value, setter]: any) => (
              <div key={label}>
                <label className="block font-medium">{label}</label>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={value}
                  onChange={(e) => setter(Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-slate-500">{value}/10</div>
              </div>
            ))}

            <button
              onClick={() => setPhase('gita')}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl"
            >
              Continue
            </button>
          </section>
        )}

        {/* GITA */}
        {phase === 'gita' && (
          <section className="space-y-8">
            <h2 className="text-2xl font-semibold">
              Identity & Ahamkāra Involvement
            </h2>

            <p className="text-slate-600">
              Psychology stabilizes the system.  
              This lens examines who you felt was being threatened.
            </p>

            {[
              ['The criticism felt personal', personalization, setPersonalization],
              ['My worth felt tied to this role or approval', roleFusion, setRoleFusion],
              ['If this role disappeared, I would feel diminished', egoThreat, setEgoThreat],
            ].map(([label, value, setter]: any) => (
              <div key={label}>
                <label className="block font-medium">{label}</label>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={value}
                  onChange={(e) => setter(Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-sm text-slate-500">{value}/10</div>
              </div>
            ))}

            <p className="italic text-amber-700 text-sm">
              “You have agency over action, not over outcomes.”
            </p>

            <button
              onClick={() => setPhase('actions')}
              className="px-6 py-3 bg-amber-600 text-white rounded-xl"
            >
              Continue
            </button>
          </section>
        )}

        {/* ACTION SPACE */}
        {phase === 'actions' && (
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold">
              Decision Space
            </h2>

            <p className="text-slate-600">
              Select only the actions that felt genuinely available
              to you in that moment — not what you think you “should” do.
            </p>

            {[
              ['Ignore and move on', 'ignore'],
              ['Respond neutrally', 'neutralReply'],
              ['Ask for clarification', 'clarify'],
              ['Assert a boundary respectfully', 'assertBoundary'],
              ['Document the incident', 'document'],
              ['Seek mediation or support', 'seekMediation'],
              ['Plan a future exit', 'planExit'],
              ['Mentally disengage without resentment', 'mentalDetach'],
            ].map(([label, key]) => (
              <label key={key} className="flex gap-3 items-center">
                <input
                  type="checkbox"
                  checked={actions[key as keyof ActionSet]}
                  onChange={(e) =>
                    setActions({ ...actions, [key]: e.target.checked })
                  }
                />
                <span>{label}</span>
              </label>
            ))}

            <button
              onClick={async () => {
                await saveSession();
                setPhase('explain');
              }}
              className="px-6 py-3 bg-slate-800 text-white rounded-xl"
            >
              See How This Works
            </button>
          </section>
        )}

        {/* EXPLAIN */}
        {phase === 'explain' && (
          <section className="space-y-6 bg-white p-8 rounded-3xl shadow-lg">
            <h2 className="text-2xl font-semibold">
              How to Read Your Result
            </h2>

            <p>
              Think of your inner state as a space with two independent axes:
            </p>

            <ul className="list-disc pl-6 text-slate-700">
              <li><strong>Psychological regulation</strong> — nervous system stability</li>
              <li><strong>Identity looseness</strong> — how tightly “I” is bound to role or outcome</li>
            </ul>

            <p className="text-slate-600">
              Each axis alone helps.  
              Together, they expand the number of actions you can access.
            </p>

            <button
              onClick={() => setPhase('result')}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl"
            >
              View My Result
            </button>
          </section>
        )}

        {/* RESULT */}
        {phase === 'result' && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-3xl p-8 shadow-lg space-y-6"
          >
            <h2 className="text-2xl font-serif font-bold">
              Your Decision Space Expanded
            </h2>

            <p><strong>Psychological regulation score:</strong> {psychologyScore}</p>
            <p><strong>Identity looseness score:</strong> {gitaScore}</p>
            <p><strong>Available actions:</strong> {actionCount}</p>

            <p className="italic text-slate-700">
              When regulation stabilizes and identity loosens,
              the action space expands — without forcing positivity.
            </p>
          </motion.section>
        )}
      </div>
    </div>
  );
}