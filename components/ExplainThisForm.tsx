'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'clarity_request_draft_v2';
type Mode = 'text' | 'audio';

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export function ExplainMeForm() {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<Mode>('text');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const [draft, setDraft] = useState({
    name: '',
    email: '',
    situation: '',
    attempts: '',
    clarityHope: '',
    heaviness: 5,
    dob: '',
    tob: '',
    pob: '',
  });

  const TOTAL_STEPS = 6;

  /* ---------------- Persist draft ---------------- */
  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setDraft(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  }, [draft]);

  /* ---------------- Audio ---------------- */
  useEffect(() => {
    if (!audioBlob) return;
    const url = URL.createObjectURL(audioBlob);
    setAudioUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [audioBlob]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      chunksRef.current = [];
      setAudioBlob(blob);
    };
    recorder.start();
    mediaRecorderRef.current = recorder;
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  /* ---------------- Navigation ---------------- */
  const next = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  const back = () => setStep((s) => Math.max(0, s - 1));
  const goToPreview = () => setShowPreview(true);

  const canContinue = () => {
    if (step === 0) return isValidEmail(draft.email);
    if (step === 2 && mode === 'text')
      return draft.situation.trim().length >= 20;
    return true;
  };

  /* ---------------- Submit ---------------- */
  const submitForm = async () => {
    setSubmitting(true);
    const formData = new FormData();

    Object.entries(draft).forEach(([k, v]) =>
      formData.append(k, String(v ?? ''))
    );
    formData.append('input_type', mode);

    if (mode === 'audio' && audioBlob) {
      formData.append('audio', audioBlob, 'recording.webm');
    }

    try {
      const res = await fetch('/api/explain-me', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error();
      sessionStorage.removeItem(STORAGE_KEY);
      const { id } = await res.json();
      setSubmitted(true);

      setTimeout(() => {
        window.location.href = `/explain-me/insight/${id}`;
      }, 1200);
    } catch {
      alert('Submission failed. Please try again.');
      setSubmitting(false);
    }
  };

  /* ---------------- UI tokens ---------------- */
  const INPUT =
    'w-full h-12 px-4 py-3 border-2 rounded-xl bg-white shadow-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500';

  const TEXTAREA =
    'w-full min-h-[140px] px-4 py-3 border-2 rounded-xl bg-white shadow-sm resize-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500';

  const BTN =
    'w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl disabled:from-slate-300 disabled:to-slate-400 disabled:text-slate-600 disabled:cursor-not-allowed';

  /* ---------------- Preview ---------------- */
  if (showPreview) {
    return (
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        <h2 className="text-2xl font-serif text-indigo-700">
          Here’s what we understood
        </h2>
        <p className="text-sm text-slate-600">
          You’ll see a short AI clarity next. Full report unlocks after payment.
        </p>

        <div className="text-sm space-y-2 text-slate-700">
          <p><strong>Name:</strong> {draft.name || '—'}</p>
          <p><strong>Heaviness:</strong> {draft.heaviness}/10</p>
          {mode === 'text'
            ? <p className="whitespace-pre-wrap">{draft.situation}</p>
            : audioUrl && <audio controls src={audioUrl} />}
        </div>

        <div className="flex gap-3">
          <button onClick={() => setShowPreview(false)} className={BTN}>Back</button>
          <button onClick={submitForm} className={BTN} disabled={submitting}>
            {submitting ? 'Submitting…' : 'Confirm & Continue'}
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Main ---------------- */
  return (
    <div className="max-w-2xl mx-auto px-4 pb-32">
      <div className="p-6 bg-gradient-to-br from-white via-rose-50/60 to-indigo-50/40 rounded-3xl">

        <p className="text-xs text-slate-500 mb-4">
          Step {step + 1} of {TOTAL_STEPS} · Progress saved automatically
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >

            {/* STEP 0 */}
            {step === 0 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  Let’s start gently
                </h2>
                <input className={INPUT} placeholder="Your name (optional)"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                <input className={INPUT} placeholder="Email (required)"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
                {!isValidEmail(draft.email) && draft.email && (
                  <p className="text-xs text-rose-600">
                    Please enter a valid email to continue
                  </p>
                )}
              </>
            )}

            {/* STEP 2 */}
            {step === 1 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  What’s been weighing on you?
                </h2>
                <p className="text-sm text-slate-600">
                  A few sentences are enough. Write the way you’d explain it to a kind friend.
                </p>
                <textarea
                  className={TEXTAREA}
                  placeholder="What’s happening, and why does it feel heavy right now?"
                  value={draft.situation}
                  onChange={(e) => setDraft({ ...draft, situation: e.target.value })}
                />
              </>
            )}

            {/* STEP 3 – Heaviness */}
            {step === 2 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  How heavy does this feel emotionally?
                </h2>
                <p className="text-sm text-slate-600">
                  This helps us calibrate emotional load — there’s no right answer.
                </p>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Light (1)</span>
                  <span>{draft.heaviness}/10</span>
                  <span>Very heavy (10)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={draft.heaviness}
                  onChange={(e) =>
                    setDraft({ ...draft, heaviness: Number(e.target.value) })
                  }
                  className="w-full accent-indigo-600"
                />
              </>
            )}

            {/* STEP 4 – Optional */}
            {step === 3 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  Optional: Birth context
                </h2>
                <p className="text-sm text-slate-600">
                  Used only for deeper pattern recognition — not prediction.
                </p>
                <input type="date" className={INPUT}
                  value={draft.dob}
                  onChange={(e) => setDraft({ ...draft, dob: e.target.value })} />
                <input type="time" className={INPUT}
                  value={draft.tob}
                  onChange={(e) => setDraft({ ...draft, tob: e.target.value })} />
                <input className={INPUT} placeholder="City, Country"
                  value={draft.pob}
                  onChange={(e) => setDraft({ ...draft, pob: e.target.value })} />
              </>
            )}

            {/* STEP 5 – Optional */}
            {step === 4 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  Optional: What have you already tried?
                </h2>
                <p className="text-sm text-slate-600">
                  This helps us avoid repeating what hasn’t helped.
                </p>
                <textarea
                  className={TEXTAREA}
                  placeholder="Therapy, books, conversations, practices…"
                  value={draft.attempts}
                  onChange={(e) => setDraft({ ...draft, attempts: e.target.value })}
                />
              </>
            )}

            {/* STEP 6 – Optional */}
            {step === 5 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  Optional: What clarity are you hoping for?
                </h2>
                <p className="text-sm text-slate-600">
                  Even a vague answer is okay.
                </p>
                <textarea
                  className={TEXTAREA}
                  placeholder="What would feel like relief or clarity right now?"
                  value={draft.clarityHope}
                  onChange={(e) =>
                    setDraft({ ...draft, clarityHope: e.target.value })
                  }
                />
              </>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sticky footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur border-t border-slate-200 p-4 z-50">
        <div className="flex gap-3 max-w-2xl mx-auto">
          {step > 0 && (
            <button onClick={back} className={BTN}>
              Back
            </button>
          )}
          <button
            onClick={step === TOTAL_STEPS - 1 ? goToPreview : next}
            disabled={!canContinue()}
            className={BTN}
          >
            {step === TOTAL_STEPS - 1 ? 'Preview & Continue' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}



