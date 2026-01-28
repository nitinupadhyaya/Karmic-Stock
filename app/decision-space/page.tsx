'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import {ActionSpaceGraph} from '@/components/ActionSpaceGraph';

import type {
  ActionNode,
  Constraint,
  DetachmentChoice,
} from '@/lib/decisionTypes';

/* -------------------------------------------------
   TYPES
------------------------------------------------- */

type Step =
  | 'intake'
  | 'actions'
  | 'feasibility'
  | 'constraints'
  | 'detachment'
  | 'dharma'
  | 'action-space'
  | 'micro-dharma'
  | 'closure';



type ConstraintPrimitive =
  | 'fear'
  | 'identity'
  | 'attachment'
  | 'uncertainty'
  | 'duty'
  | 'fatigue'
  | 'custom';

type MappedConstraintPrimitive =
  Exclude<ConstraintPrimitive, 'custom'>;

type InterventionStyle =
  | 'cognitive'
  | 'somatic'
  | 'values'
  | 'exposure'
  | 'permission'
  | 'rest';


/* -------------------------------------------------
   MAIN COMPONENT
------------------------------------------------- */

export default function DecisionWorkbookFlow() {
  const [step, setStep] = useState<Step>('intake');
  const [situation, setSituation] = useState('');
  const [actions, setActions] = useState<ActionNode[]>([]);
  const [currentAction, setCurrentAction] = useState('');

  /* -------------------------------------------------
     HELPERS
  ------------------------------------------------- */

  const addAction = () => {
  if (!currentAction.trim()) return;

  setActions([
    ...actions,
    {
      id: crypto.randomUUID(),
      label: currentAction.trim(),
      feasibility: 1,
      type: 'declared', // 👈 REQUIRED
    },
  ]);

  setCurrentAction('');
};

  const updateFeasibility = (id: string, value: number) => {
    setActions(actions.map(a => (a.id === id ? { ...a, feasibility: value } : a)));
  };

  const INTERVENTION_MAP: Record<MappedConstraintPrimitive, {
  title: string;
  tone: string;
  prompt: string;
}> = {
  fear: {
    title: 'Fear-based holding',
    tone: 'Exposure',
    prompt: 'What would happen if this fear were allowed to exist without acting on it?'
  },
  identity: {
    title: 'Identity binding',
    tone: 'Cognitive',
    prompt: 'Who would you be if this label softened slightly?'
  },
  attachment: {
    title: 'Attachment to outcome',
    tone: 'Values',
    prompt: 'What matters even if this outcome never arrives?'
  },
  uncertainty: {
    title: 'Intolerance of not knowing',
    tone: 'Permission',
    prompt: 'What if clarity is not required right now?'
  },
  duty: {
    title: 'Sense of obligation',
    tone: 'Values',
    prompt: 'Which duty is assumed rather than chosen?'
  },
  fatigue: {
    title: 'Energy depletion',
    tone: 'Rest',
    prompt: 'What would be different if rest were legitimate?'
  }
};

const CONSTRAINT_PRIMITIVES: Record<ConstraintPrimitive, {
  title: string;
  hint: string;
}> = {
  fear: {
    title: 'Fear',
    hint: 'Threat, loss, rejection, consequences'
  },
  identity: {
    title: 'Identity',
    hint: 'Self-image, roles, labels'
  },
  attachment: {
    title: 'Attachment',
    hint: 'Needing a specific outcome'
  },
  uncertainty: {
    title: 'Uncertainty',
    hint: 'Discomfort with not knowing'
  },
  duty: {
    title: 'Duty',
    hint: 'Obligation, shoulds'
  },
  fatigue: {
    title: 'Fatigue',
    hint: 'Low energy, burnout'
  },
  custom: {
    title: 'Custom',
    hint: 'Name it freely'
  }
};

const [constraints, setConstraints] = useState<Constraint[]>([]);
const [activePrimitive, setActivePrimitive] = useState<ConstraintPrimitive>('fear');
const [constraintLabel, setConstraintLabel] = useState('');
const [linkedActions, setLinkedActions] = useState<string[]>([]);

const [detachments, setDetachments] = useState<DetachmentChoice[]>([]);

const addConstraint = () => {
  if (!constraintLabel.trim()) return;

  setConstraints(prev => [
    ...prev,
    {
      id: crypto.randomUUID(),
      label: constraintLabel.trim(),
      type: activePrimitive,
      linkedActionIds: linkedActions
    }
  ]);

  setConstraintLabel('');
  setLinkedActions([]);
};

const updateDetachment = (constraintId: string, value: number) => {
  setDetachments(prev => {
    const existing = prev.find(d => d.constraintId === constraintId);
    if (existing) {
      return prev.map(d =>
        d.constraintId === constraintId ? { ...d, distance: value } : d
      );
    }
    return [...prev, { constraintId, distance: value }];
  });
};



/* -------------------------------------------------
     UI
------------------------------------------------- */

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7f6f3] to-[#e8e6e3] px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">

          {/* STEP 0 – INTAKE */}
          {step === 'intake' && (
            <motion.section
              key="intake"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-10"
            >
              <h1 className="text-4xl font-serif font-bold text-slate-800 text-center">
                Let’s map one stuck situation
              </h1>
              <p className="text-center text-slate-600 max-w-2xl mx-auto">
                This is not about fixing or deciding — only about seeing what feels blocked.
              </p>
              <textarea
                value={situation}
                onChange={e => setSituation(e.target.value)}
                placeholder="Describe the situation where you feel confused or stuck…"
                className="w-full min-h-[120px] p-4 rounded-2xl border border-slate-300 bg-white/80 backdrop-blur focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <div className="text-center">
                <button
                  onClick={() => setStep('actions')}
                  disabled={!situation.trim()}
                  className="px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl font-semibold disabled:opacity-40"
                >
                  Begin mapping
                </button>
              </div>
            </motion.section>
          )}

          {/* STEP 1 – ACTION LIST */}
          {step === 'actions' && (
            <motion.section
              key="actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              <h2 className="text-3xl font-serif font-bold text-slate-800 text-center">
                What actions exist?
              </h2>
              <p className="text-center text-slate-600">
                Actions are things you could do — not outcomes.
              </p>

              <div className="flex gap-3">
                <input
                  value={currentAction}
                  onChange={e => setCurrentAction(e.target.value)}
                  placeholder="One possible action…"
                  className="flex-1 p-4 rounded-xl border border-slate-300"
                />
                <button
                  onClick={addAction}
                  className="px-6 py-4 bg-emerald-600 text-white rounded-xl font-semibold"
                >
                  Add
                </button>
              </div>

              <ul className="grid md:grid-cols-2 gap-4">
                {actions.map(a => (
                  <li
                    key={a.id}
                    className="p-4 rounded-xl bg-white/80 border border-slate-200 text-slate-700"
                  >
                    {a.label}
                  </li>
                ))}
              </ul>

              <div className="text-center">
                <button
                  onClick={() => setStep('feasibility')}
                  disabled={actions.length < 2}
                  className="px-8 py-4 bg-gradient-to-r from-slate-700 to-slate-800 text-white rounded-2xl font-semibold disabled:opacity-40"
                >
                  Continue
                </button>
              </div>
            </motion.section>
          )}

          {/* STEP 2 – FEASIBILITY */}
          {step === 'feasibility' && (
            <motion.section
              key="feasibility"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-10"
            >
              <h2 className="text-3xl font-serif font-bold text-slate-800 text-center">
                How possible does each action feel?
              </h2>
              <p className="text-center text-slate-600">
                Don’t explain — go with your immediate sense.
              </p>

              <div className="space-y-6">
                {actions.map(a => (
                  <div key={a.id} className="space-y-2">
                    <label className="font-semibold text-slate-700">{a.label}</label>
                    <input
                      type="range"
                      min={0}
                      max={4}
                      step={1}
                      value={a.feasibility}
                      onChange={e => updateFeasibility(a.id, Number(e.target.value))}
                      className="w-full accent-emerald-600"
                    />
                    <div className="text-sm text-slate-500">
                      {['Impossible', 'Very hard', 'Hard', 'Possible', 'Easy'][a.feasibility]}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={() => setStep('constraints')}
                  className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl font-semibold"
                >
                  What makes this hard?
                </button>
              </div>
            </motion.section>
          )}

          {/* PLACEHOLDERS */}
          {step === 'constraints' && (
  <motion.section
    key="constraints"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-10"
  >
    <h2 className="text-3xl font-serif font-bold text-slate-800 text-center">
      What makes these actions hard?
    </h2>

    <p className="text-center text-slate-600 max-w-2xl mx-auto">
      We are not explaining or solving.  
      Only naming what reduces ease.
    </p>

    {/* Primitive selector */}
    <div className="flex flex-wrap justify-center gap-2">
      {(Object.keys(CONSTRAINT_PRIMITIVES) as ConstraintPrimitive[]).map(p => (
        <button
          key={p}
          onClick={() => setActivePrimitive(p)}
          className={`px-4 py-2 rounded-full text-sm font-semibold border
            ${
              activePrimitive === p
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-slate-700 border-slate-300'
            }`}
        >
          {CONSTRAINT_PRIMITIVES[p].title}
        </button>
      ))}
    </div>

    {/* Constraint creation */}
    <div className="p-6 rounded-2xl bg-white/80 border border-slate-200 space-y-4">
      <p className="text-sm text-slate-500 italic">
        {CONSTRAINT_PRIMITIVES[activePrimitive].hint}
      </p>

      <input
        value={constraintLabel}
        onChange={e => setConstraintLabel(e.target.value)}
        placeholder="Name the constraint in simple words…"
        className="w-full p-4 rounded-xl border border-slate-300"
      />

      {/* Link to actions */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-700">
          Affects which actions?
        </p>
        {actions.map(a => (
          <label key={a.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={linkedActions.includes(a.id)}
              onChange={e =>
                setLinkedActions(prev =>
                  e.target.checked
                    ? [...prev, a.id]
                    : prev.filter(id => id !== a.id)
                )
              }
            />
            {a.label}
          </label>
        ))}
      </div>

      <button
        onClick={addConstraint}
        className="px-6 py-3 bg-slate-800 text-white rounded-xl font-semibold"
      >
        Add constraint
      </button>
    </div>

    {/* Existing constraints */}
    {constraints.length > 0 && (
      <div className="space-y-4">
        {constraints.map(c => (
          <div
            key={c.id}
            className="p-4 rounded-xl bg-white border border-slate-200 flex justify-between items-start"
          >
            <div>
              <p className="font-semibold text-slate-800">{c.label}</p>
              <p className="text-xs text-slate-500">
                {CONSTRAINT_PRIMITIVES[c.type].title} · affects {c.linkedActionIds.length} action(s)
              </p>
            </div>
            <button
              onClick={() =>
                setConstraints(prev => prev.filter(x => x.id !== c.id))
              }
              className="text-slate-400 hover:text-red-500"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    )}

    <div className="text-center">
      <button
        onClick={() => setStep('detachment')}
        disabled={constraints.length === 0}
        className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl font-semibold disabled:opacity-40"
      >
        Notice the grip
      </button>
    </div>
  </motion.section>
)}

          {step === 'detachment' && (
            <motion.section
                key="detachment"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-10"
            >
            <h2 className="text-3xl font-serif font-bold text-slate-800 text-center">
                Loosening the grip
            </h2>

            <p className="text-center text-slate-600 max-w-2xl mx-auto">
                We are not removing constraints.  
                Only noticing how tightly each one holds right now.
            </p>

            <div className="space-y-8">
                {constraints.map(c => {
                const intervention =
                    c.type === 'custom'
                    ? null
                    : INTERVENTION_MAP[c.type];
                const current =
                detachments.find(d => d.constraintId === c.id)?.distance ?? 0;

                return (
                <div
  key={c.id}
  className="p-6 rounded-2xl bg-white/80 border border-slate-200 space-y-4"
>
  <div className="flex justify-between items-start gap-4">
    <div>
      <h3 className="font-semibold text-slate-800">{c.label}</h3>

      {intervention ? (
        <p className="text-sm text-slate-500 italic">
          {intervention.title} · {intervention.tone} style
        </p>
      ) : (
        <p className="text-sm text-slate-500 italic">
          Custom constraint · counsellor-led reflection
        </p>
      )}
    </div>
  </div>

  {intervention ? (
    <p className="text-slate-600 text-sm">
      {intervention.prompt}
    </p>
  ) : (
    <p className="text-slate-600 text-sm">
      Sit with this constraint without interpretation.  
      Let the meaning emerge through dialogue.
    </p>
  )}

  <input
    type="range"
    min={0}
    max={4}
    step={1}
    value={current}
    onChange={e =>
      updateDetachment(c.id, Number(e.target.value))
    }
    className="w-full accent-emerald-600"
  />

  <div className="text-sm text-slate-500">
    {[
      'Completely fused',
      'Very tight',
      'Some distance',
      'Mostly observing',
      'No longer gripping'
    ][current]}
  </div>
</div>
                );
                })}
                </div>

                <div className="text-center">
                    <button
                    onClick={() => setStep('dharma')}
                    className="px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl font-semibold"
                    >
                        Move to values
                    </button>
                </div>
            </motion.section>
            )}
          {step === 'dharma' && (
  <motion.section
    key="dharma"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-10"
  >
    <h2 className="text-3xl font-serif font-bold text-slate-800 text-center">
      Acting without inner resolution
    </h2>

    <p className="text-center text-slate-600 max-w-2xl mx-auto">
      Nothing inside needs to change first.  
      We are only noticing which actions can exist even while constraints remain.
    </p>

    {/* Dharma candidates */}
    <div className="space-y-4">
      {actions.map(action => {
        const linkedConstraints = constraints.filter(c =>
          c.linkedActionIds.includes(action.id)
        );

        const maxDetachment = linkedConstraints
          .map(c =>
            detachments.find(d => d.constraintId === c.id)?.distance ?? 0
          )
          .reduce((a, b) => Math.max(a, b), 0);

        const eligible =
          action.feasibility <= 3 && maxDetachment >= 1;

        if (!eligible) return null;

        return (
          <div
            key={action.id}
            className="p-5 rounded-2xl bg-white/80 border border-slate-200 space-y-2"
          >
            <p className="font-semibold text-slate-800">
              {action.label}
            </p>

            <p className="text-sm text-slate-600">
              This action does not require certainty, confidence, or emotional readiness.
            </p>

            <p className="text-xs text-slate-500 italic">
              Feels: {['Impossible', 'Very hard', 'Hard', 'Possible', 'Easy'][action.feasibility]}
            </p>
          </div>
        );
      })}
    </div>

    {/* If no dharmic actions are visible */}
    {actions.every(action => {
      const linkedConstraints = constraints.filter(c =>
        c.linkedActionIds.includes(action.id)
      );
      const maxDetachment = linkedConstraints
        .map(c =>
          detachments.find(d => d.constraintId === c.id)?.distance ?? 0
        )
        .reduce((a, b) => Math.max(a, b), 0);

      return !(action.feasibility <= 3 && maxDetachment >= 1);
    }) && (
      <div className="p-6 rounded-2xl bg-white/60 border border-slate-200 text-center">
        <p className="text-slate-600">
          No action is ready to be carried yet.  
          That itself is information — not a failure.
        </p>
      </div>
    )}

    <div className="text-center space-y-4">
      <p className="text-sm text-slate-500 italic">
        Dharma is not effort.  
        It is orientation.
      </p>

      <button
  onClick={() => setStep('micro-dharma')}
  className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl font-semibold"
>
  Try a small experiment
</button>
    </div>
  </motion.section>
)}

<ActionSpaceGraph
  actions={actions}
  constraints={constraints}
  detachments={detachments}
  mode="now"
/>

    {step === 'micro-dharma' && (
  <motion.section
    key="micro-dharma"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-10"
  >
    <h2 className="text-3xl font-serif font-bold text-slate-800 text-center">
      A small dharmic experiment
    </h2>

    <p className="text-center text-slate-600 max-w-2xl mx-auto">
      This is not a commitment or a solution.  
      It is a short experiment — done once, imperfectly.
    </p>

    <div className="p-6 rounded-2xl bg-white/80 border border-slate-200 space-y-4">
      <p className="font-semibold text-slate-800">
        Choose one:
      </p>

      <ul className="space-y-3 text-slate-700 text-sm">
        <li>• Take one relevant action for <strong>5 minutes only</strong>.</li>
        <li>• Do the action without explaining it to anyone.</li>
        <li>• Stop even if it feels unfinished.</li>
        <li>• Do not evaluate whether it “worked”.</li>
      </ul>

      <p className="text-xs text-slate-500 italic">
        The purpose is not progress — only noticing.
      </p>
    </div>

    <div className="text-center">
      <button
        onClick={() => setStep('closure')}
        className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl font-semibold"
      >
        Close this session
      </button>
    </div>
  </motion.section>
)}
          {step === 'closure' && (
  <motion.section
    key="closure"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-10 text-center"
  >
    <h2 className="text-3xl font-serif font-bold text-slate-800">
      Pause and integrate
    </h2>

    <p className="text-slate-600 max-w-xl mx-auto">
      Nothing here needs to be remembered, fixed, or decided.  
      What mattered was the seeing.
    </p>

    <div className="p-6 rounded-2xl bg-white/70 border border-slate-200 max-w-xl mx-auto">
      <p className="text-sm text-slate-600">
        If something softened, that is enough.  
        If nothing changed, that is also information.
      </p>
    </div>

    <p className="text-xs text-slate-500 italic">
      Dharma continues quietly — even without effort.
    </p>
  </motion.section>
)}

        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------
   PLACEHOLDER SECTION
------------------------------------------------- */

function Placeholder({ title, next }: { title: string; next?: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-center"
    >
      <h2 className="text-3xl font-serif font-bold text-slate-800">{title}</h2>
      <p className="text-slate-600">
        This screen will be expanded in the next iteration.
      </p>
      {next && (
        <button
          onClick={next}
          className="px-8 py-4 bg-slate-800 text-white rounded-2xl font-semibold"
        >
          Continue
        </button>
      )}
    </motion.section>
  );
}
