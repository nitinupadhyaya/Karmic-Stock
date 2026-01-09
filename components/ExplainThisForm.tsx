'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'explain_me_draft_v1';

export function ExplainMeForm() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [mode, setMode] = useState<'text' | 'audio'>('text');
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

  // Restore draft
  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setDraft(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  // Persist draft
  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  }, [draft]);

  // Audio URL
  useEffect(() => {
    if (!audioBlob) return;
    const url = URL.createObjectURL(audioBlob);
    setAudioUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [audioBlob]);

  // Audio recording
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);

    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      chunksRef.current = [];
      setAudioBlob(blob);
    };

    mediaRecorderRef.current = recorder;
    recorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  // Submit
  const submitForm = async () => {
    setSubmitting(true);

    const formData = new FormData();
    Object.entries(draft).forEach(([k, v]) => formData.append(k, String(v)));
    formData.append('input_type', mode);

    if (mode === 'audio' && audioBlob) {
      formData.append('audio', audioBlob);
    }

    try {
      const res = await fetch('/api/explain-me', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Failed');

      sessionStorage.removeItem(STORAGE_KEY);
      const { id } = await res.json();
      setSubmitted(true);

      setTimeout(() => {
        window.location.href = `/explain-me/insight/${id}`;
      }, 1200);
    } catch {
      alert('Submission failed.');
      setSubmitting(false);
    }
  };

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));

  // Success state
  if (submitted) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <h2 className="text-2xl font-serif mb-3 text-rose-700">
          Thank you, {draft.name || 'friend'}
        </h2>
        <p className="text-sm text-slate-600">
          Your insight is being prepared with care. You will be redirected in a moment.
        </p>
      </div>
    );
  }

  // Preview
  if (showPreview) {
    return (
      <div className="max-w-2xl mx-auto card p-8 space-y-6">
        <h2 className="text-2xl font-serif text-indigo-700">
          Here’s what we understood
        </h2>

        <div className="space-y-3 text-sm text-slate-700">
          <p>
            <span className="font-semibold">Name:</span> {draft.name || '—'}
          </p>
          <p>
            <span className="font-semibold">Emotional heaviness:</span> {draft.heaviness} / 10
          </p>

          {mode === 'text' ? (
            <>
              <div>
                <p className="font-semibold mb-1">Situation</p>
                <p className="whitespace-pre-wrap">{draft.situation}</p>
              </div>
              <div>
                <p className="font-semibold mb-1">What you tried</p>
                <p className="whitespace-pre-wrap">{draft.attempts || '—'}</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Desired clarity</p>
                <p className="whitespace-pre-wrap">{draft.clarityHope || '—'}</p>
              </div>
            </>
          ) : (
            audioUrl && <audio controls src={audioUrl} className="w-full" />
          )}

          {(draft.dob || draft.tob || draft.pob) && (
            <div>
              <p className="font-semibold mb-1">Additional context</p>
              <p>
                {[draft.dob, draft.tob, draft.pob].filter(Boolean).join(' · ')}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => setShowPreview(false)}
            className="btn-secondary"
          >
            Back
          </button>
          <button
            type="button"
            onClick={submitForm}
            disabled={submitting}
            className="btn-primary"
          >
            {submitting ? 'Submitting…' : 'Confirm & Submit'}
          </button>
        </div>
      </div>
    );
  }

  // Main form
  return (
    <div className="max-w-xl mx-auto">
      <div className="card bg-gradient-to-br from-rose-50 to-indigo-50 p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="step-label">Step {step + 1} of 7</p>
            <h1 className="mt-1 text-xl font-serif text-slate-900">
              Explain Me
            </h1>
          </div>
          {/* Simple progress indicator */}
          <div className="flex h-1.5 w-28 overflow-hidden rounded-full bg-slate-200">
            <div
              className="bg-indigo-500 transition-all"
              style={{ width: `${((step + 1) / 7) * 100}%` }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-5 relative"
          >
            {/* STEP 0: Name */}
            {step === 0 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  What should we call you?
                </h2>
                <p className="text-sm text-slate-600">
                  You can use your real name or a nickname—whatever feels safe.
                </p>
                <input
                  placeholder="Your first name"
                  value={draft.name}
                  onChange={(e) =>
                    setDraft({ ...draft, name: e.target.value })
                  }
                  className="input"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={!draft.name}
                    onClick={next}
                    className="btn-primary"
                  >
                    Continue
                  </button>
                </div>
              </>
            )}

            {/* STEP 1: Mode */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-serif text-indigo-800">
                  How would you like to share?
                </h2>
                <p className="text-sm text-slate-600">
                  Choose what feels most natural right now.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setMode('text');
                    next();
                  }}
                  className="btn-secondary w-full justify-start gap-3"
                >
                  <span>✍️</span>
                  <span>Write your thoughts</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMode('audio');
                    next();
                  }}
                  className="btn-secondary w-full justify-start gap-3"
                >
                  <span>🎙</span>
                  <span>Record your voice (in browser)</span>
                </button>

                <button
                  type="button"
                  onClick={back}
                  className="btn-ghost w-full justify-center"
                >
                  Back
                </button>
              </div>
            )}

            {/* STEP 2: Situation (text mode) */}
            {step === 2 && mode === 'text' && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  What’s been weighing on you?
                </h2>
                <p className="text-sm text-slate-600">
                  Take your time. There is no right or wrong way to express this.
                </p>
                <textarea
                  rows={6}
                  placeholder="Share what’s happening, how it feels, and anything that feels important."
                  value={draft.situation}
                  onChange={(e) =>
                    setDraft({ ...draft, situation: e.target.value })
                  }
                  className="textarea"
                />
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={back}
                    className="btn-ghost"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={!draft.situation}
                    onClick={next}
                    className="btn-primary"
                  >
                    Continue
                  </button>
                </div>
              </>
            )}

            {/* STEP 6: Birth details (your existing step) */}
            {step === 6 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  Optional — birth details (if relevant)
                </h2>
                <p className="text-sm text-slate-600">
                  Share this only if you feel comfortable and it feels relevant.
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="step-label mb-1 block">Date of birth</label>
                    <input
                      type="date"
                      value={draft.dob}
                      onChange={(e) =>
                        setDraft({ ...draft, dob: e.target.value })
                      }
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="step-label mb-1 block">Time of birth</label>
                    <input
                      type="time"
                      value={draft.tob}
                      onChange={(e) =>
                        setDraft({ ...draft, tob: e.target.value })
                      }
                      className="input"
                    />
                  </div>
                </div>

                <div>
                  <label className="step-label mb-1 block">
                    Place of birth
                  </label>
                  <input
                    placeholder="City, Country (e.g., Hyderabad, India)"
                    value={draft.pob}
                    onChange={(e) =>
                      setDraft({ ...draft, pob: e.target.value })
                    }
                    className="input"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={back}
                    className="btn-ghost"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPreview(true)}
                    className="btn-primary"
                  >
                    Preview & Continue
                  </button>
                </div>
              </>
            )}

            {/* TODO: Fill steps 3–5 similarly with inputs + navigation */}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

