'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

type Faculty = 'manas' | 'buddhi' | 'ahamkara' | 'citta';

interface Option {
  text: string;
  faculty: Faculty;
}

interface Question {
  prompt: string;
  options: Option[];
}

const questions: Question[] = [
  {
    prompt: 'When something emotionally upsetting happens, what do you notice first?',
    options: [
      { text: 'A strong emotional wave in my body', faculty: 'manas' },
      { text: 'My mind trying to explain or analyse it', faculty: 'buddhi' },
      { text: 'A hit to my self-worth or identity', faculty: 'ahamkara' },
      { text: 'A familiar emotional pattern repeating', faculty: 'citta' },
    ],
  },
  {
    prompt: 'After a difficult interaction, what tends to occupy your mind?',
    options: [
      { text: 'The lingering emotional feeling', faculty: 'manas' },
      { text: 'Replaying the conversation to understand it', faculty: 'buddhi' },
      { text: 'What it says about me as a person', faculty: 'ahamkara' },
      { text: 'How similar this feels to past situations', faculty: 'citta' },
    ],
  },
  {
    prompt: 'What feels most uncomfortable during emotional stress?',
    options: [
      { text: 'The intensity of feelings themselves', faculty: 'manas' },
      { text: 'Not knowing what something means', faculty: 'buddhi' },
      { text: 'Feeling unvalued, unseen, or diminished', faculty: 'ahamkara' },
      { text: 'The sense of being stuck in a loop', faculty: 'citta' },
    ],
  },
  {
    prompt: 'When emotions resurface unexpectedly, it usually feels like…',
    options: [
      { text: 'A sudden emotional surge', faculty: 'manas' },
      { text: 'Confusion about why this is happening', faculty: 'buddhi' },
      { text: 'An old wound being touched', faculty: 'ahamkara' },
      { text: 'Something from the past repeating itself', faculty: 'citta' },
    ],
  },
  {
    prompt: 'What helps you feel slightly better in emotional moments?',
    options: [
      { text: 'Calming my body or breath', faculty: 'manas' },
      { text: 'Gaining clarity or insight', faculty: 'buddhi' },
      { text: 'Feeling reassured or validated', faculty: 'ahamkara' },
      { text: 'Understanding the deeper pattern', faculty: 'citta' },
    ],
  },
  {
    prompt: 'If you stay stuck emotionally, it’s usually because…',
    options: [
      { text: 'The feelings don’t settle easily', faculty: 'manas' },
      { text: 'I keep thinking about it', faculty: 'buddhi' },
      { text: 'It feels personal or identity-related', faculty: 'ahamkara' },
      { text: 'It keeps repeating over time', faculty: 'citta' },
    ],
  },
  {
    prompt: 'Which statement feels most familiar?',
    options: [
      { text: 'My emotions feel bigger than I expect', faculty: 'manas' },
      { text: 'I need to understand before I can relax', faculty: 'buddhi' },
      { text: 'I take things deeply to heart', faculty: 'ahamkara' },
      { text: 'I see the same themes showing up again', faculty: 'citta' },
    ],
  },
  {
    prompt: 'When reflecting on emotional difficulty, your attention goes to…',
    options: [
      { text: 'How it feels right now', faculty: 'manas' },
      { text: 'Why it happened', faculty: 'buddhi' },
      { text: 'What it means about me', faculty: 'ahamkara' },
      { text: 'Where I have felt this before', faculty: 'citta' },
    ],
  },
];

export default function AntahkaranaAssessment() {
  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState<Record<Faculty, number>>({
    manas: 0,
    buddhi: 0,
    ahamkara: 0,
    citta: 0,
  });

  const current = questions[index];

  const selectOption = (faculty: Faculty) => {
    setScores((prev) => ({ ...prev, [faculty]: prev[faculty] + 1 }));
    setIndex((i) => i + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40 flex items-center justify-center px-6">
      <div className="max-w-2xl w-full">

        <AnimatePresence mode="wait">
          {index < questions.length ? (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white/90 backdrop-blur rounded-4xl p-10 shadow-xl border border-amber-100/70"
            >
              <p className="text-sm text-slate-500 mb-4">
                Reflection {index + 1} of {questions.length}
              </p>

              <h2 className="font-serif text-2xl text-slate-900 mb-8">
                {current.prompt}
              </h2>

              <div className="space-y-4">
                {current.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => selectOption(opt.faculty)}
                    className="w-full text-left px-6 py-4 rounded-2xl
                               bg-slate-50 hover:bg-amber-50
                               border border-slate-200 hover:border-amber-300
                               transition text-slate-700"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white/90 backdrop-blur rounded-4xl p-10 shadow-xl border border-amber-100/70 text-center"
            >
              <h2 className="font-serif text-2xl text-slate-900 mb-4">
                Reflection complete
              </h2>

              <p className="text-slate-600 mb-8">
                We’ll now show how your inner system appears to be responding —
                with a gentle practice to support it.
              </p>

              <button
                onClick={() => {
                  sessionStorage.setItem(
                    'antahkaranaScores',
                    JSON.stringify(scores)
                  );
                  window.location.href = '/antahkarana/result';
                }}
                className="inline-flex items-center px-8 py-4
                           bg-gradient-to-r from-amber-500 to-rose-500
                           text-white rounded-3xl font-serif font-bold
                           shadow-xl hover:scale-[1.03] transition"
              >
                See my reflection
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
