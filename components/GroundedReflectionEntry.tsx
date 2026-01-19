import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --------------------------------------------------
// Types
// --------------------------------------------------
type Dimension = "manas" | "buddhi" | "chitta" | "ahamkara";

type Panel = {
  id: Dimension;
  title: string;
  question: string;
  reflection: string;
  image: string;
};


// --------------------------------------------------
// Configuration (NO visuals yet – placeholders only)
// --------------------------------------------------
const PANELS: Panel[] = [
  {
    id: "manas",
    title: "Emotional Ground",
    question: "Do you feel emotionally unsettled, drained, or overwhelmed right now?",
    reflection: "Your emotional system is asking for steadiness before action.",
    image: "/Panel/Panel1.png",
  },
  {
    id: "buddhi",
    title: "Mental Clarity",
    question: "Do you feel stuck in your thoughts, unsure what to think or decide?",
    reflection: "Clarity may come from slowing thought, not forcing decisions.",
    image: "/Panel/Panel2.png",
  },
  {
    id: "chitta",
    title: "Recurring Patterns",
    question: "Do you notice the same kinds of situations or conflicts repeating in your relationships?",
    reflection: "When patterns repeat, awareness often comes before change.",
    image: "/Panel/Panel3.png",
  },
  {
    id: "ahamkara",
    title: "Sense of Self",
    question: "Do you feel unsure about who you are or how you should show up right now?",
    reflection: "Identity feels tender when we are under relational pressure.",
    image: "/Panel/Panel4.png",
  },
];


// --------------------------------------------------
// Utility
// --------------------------------------------------
const levels = [1, 2, 3, 4, 5];

function getPrimaryDimension(scores: Record<Dimension, number>) {
  return (Object.keys(scores) as Dimension[]).reduce((a, b) =>
    scores[a] >= scores[b] ? a : b
  );
}

function getSuggestedPath(dimension: Dimension) {
  switch (dimension) {
    case "manas":
      return {
        label: "Have you recently been through a hearbreak?",
        route: "/prescription/preview",
      };
    case "buddhi":
      return {
        label: "Start with your clarity report",
        route: "/explain-me",
      };
    case "chitta":
      return {
        label: "Sometimes patterns are biological",
        route: "/shakti-rhythm/preview",
      };
    case "ahamkara":
      return {
        label: "Talk to a human guide",
        route: "/counselling",
      };
  }
}

// --------------------------------------------------
// Component
// --------------------------------------------------
export default function GroundedReflectionEntry() {
  const [step, setStep] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  const [scores, setScores] = useState<Record<Dimension, number>>({
    manas: 0,
    buddhi: 0,
    chitta: 0,
    ahamkara: 0,
  });

  const isComplete = step >= PANELS.length;


  const primaryDimension = isComplete
    ? getPrimaryDimension(scores)
    : null;

  const suggestion = primaryDimension
    ? getSuggestedPath(primaryDimension)
    : null;

  function handleSelect(level: number) {
  const current = PANELS[step];
  setSelectedLevel(level);

  setScores((prev) => ({ ...prev, [current.id]: level }));

  setTimeout(() => {
    setSelectedLevel(null);
    setStep((s) => s + 1);
  }, 450);
}


  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key={PANELS[step].id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl bg-white/90 backdrop-blur
           border border-amber-200/40
           p-8 shadow-lg"

          >
            {/* Visual Placeholder */}
          {/* Visual Panel */}
<div className="mb-6 overflow-hidden rounded-2xl
                bg-slate-100
                border border-amber-200/40">

  <div className="relative w-full aspect-[4/3]">
    <img
      src={PANELS[step].image}
      alt="Reflective illustration"
      className="absolute inset-0 h-full w-full
                 object-contain
                 p-4"
    />
  </div>

</div>


            <h3 className="mb-2 text-xl font-semibold text-slate-800">
              {PANELS[step].title}
            </h3>

            <p className="mb-6 text-slate-600">
              {PANELS[step].question}
            </p>

            {/* Resonance Meaning Guide */}
<div className="mt-4 flex items-center justify-between text-xs text-slate-400 px-2">
  <span className="flex items-center gap-1">
    <span className="inline-block w-2 h-2 rounded-full bg-emerald-300/70" />
    Less bothering
  </span>

  <span className="italic text-slate-300">
    intensity of what you’re feeling
  </span>

  <span className="flex items-center gap-1">
    Most bothering
    <span className="inline-block w-2 h-2 rounded-full bg-rose-400/70" />
  </span>
</div>

           {/* Resonance Selector */}
<div className="mt-6 flex flex-col items-center">
  <div className="flex items-end justify-center gap-4">
    {levels.map((level) => {
      const isSelected = selectedLevel === level;

      return (
        <motion.button
          key={level}
          onClick={() => handleSelect(level)}
          whileTap={{ scale: 0.9 }}
          initial={false}
          animate={{ scale: isSelected ? 1.08 : 1 }}
          className={`
            flex w-9 items-end justify-center rounded-lg
            transition-all duration-300
            border shadow-sm
            ${
              isSelected
                ? "bg-gradient-to-t from-rose-500 to-rose-400 border-rose-400 shadow-md"
                : "bg-gradient-to-t from-amber-300/70 to-amber-200/40 border-amber-300/40"
            }
          `}
          style={{ height: `${level * 12 + 16}px` }}
          aria-label={`Resonance level ${level}`}
        >
          <span className="sr-only">{level}</span>
        </motion.button>
      );
    })}
  </div>

  {/* Micro-confirmation */}
  {selectedLevel && (
    <motion.p
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-2 text-xs text-emerald-600 text-center"
    >
      Noted.
    </motion.p>
  )}

  {/* Instruction */}
  <p className="mt-3 text-sm text-slate-500 text-center max-w-xs">
    Short bar = less disturbing · Taller bar = more strongly felt
  </p>
</div>

          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white p-10 shadow-lg"
          >
            <h3 className="mb-4 text-xl font-semibold text-slate-800">
              Thank you for noticing.
            </h3>

            <p className="mb-6 text-slate-600">
              {PANELS.find((p) => p.id === primaryDimension)?.reflection}
            </p>

            <div className="rounded-xl bg-slate-50 p-6">
              <p className="mb-4 text-slate-700">
                A calm, structured place to begin has been suggested for you.
              </p>

              <a
                href={suggestion?.route}
                className="inline-flex items-center rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 hover:shadow-lg transition
                px-6 py-3 text-white transition"
              >
                {suggestion?.label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
