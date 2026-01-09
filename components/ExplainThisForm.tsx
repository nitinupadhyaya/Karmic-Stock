'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'clarity_request_draft_v2';

type Mode = 'text' | 'audio';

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
    happiness: 5, // Added for new slider
    dob: '',
    tob: '',
    pob: '',
  });

  const TOTAL_STEPS = 7;

  /* ---------------- Restore & Persist ---------------- */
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

  /* ---------------- Submit ---------------- */
  const submitForm = async () => {
  setSubmitting(true);
  const formData = new FormData();

  // Map frontend fields to exact Supabase column names
  formData.append('name', draft.name || '');
  formData.append('email', draft.email || ''); // Add email field to form if missing
  formData.append('situation', draft.situation || '');
  formData.append('attempts', draft.attempts || '');
  formData.append('clarity_hope', draft.clarityHope || ''); // Note: camelCase → snake_case
  formData.append('heaviness', draft.heaviness.toString());
  
  // Map happiness to heaviness or add happiness column to table
  // formData.append('happiness', draft.happiness.toString()); // Only if you add this column
  
  formData.append('dob', draft.dob || '');
  formData.append('tob', draft.tob || '');
  formData.append('pob', draft.pob || '');
  
  formData.append('input_type', mode);

  if (mode === 'audio' && audioBlob) {
    formData.append('audio', audioBlob, 'recording.webm');
  }

  console.log('Submitting formData:', Object.fromEntries(formData)); // Debug log

  try {
    const res = await fetch('/api/explain-me', {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('API Error:', errorText);
      throw new Error('Submission failed');
    }

    sessionStorage.removeItem(STORAGE_KEY);
    const { id } = await res.json();
    setSubmitted(true);

    setTimeout(() => {
      window.location.href = `/explain-me/insight/${id}`;
    }, 1200);
  } catch (error) {
    console.error('Submit error:', error);
    alert('Submission failed. Check console for details.');
    setSubmitting(false);
  }
};

  /* ---------------- Success ---------------- */
  if (submitted) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <h2 className="text-2xl font-serif text-rose-700">
          Thank you, {draft.name || 'friend'}
        </h2>
        <p className="text-sm text-slate-600 mt-2">
          Your insight is being prepared with care.
        </p>
      </div>
    );
  }

  /* ---------------- Preview ---------------- */
  if (showPreview) {
    return (
      <div className="max-w-2xl mx-auto card p-8 space-y-6">
        <h2 className="text-2xl font-serif text-indigo-700">
          Here's what we understood
        </h2>

        <div className="text-sm space-y-3 text-slate-700">
          <p><strong>Name:</strong> {draft.name || '—'}</p>
          <p><strong>Current heaviness:</strong> {draft.heaviness} / 10</p>
          <p><strong>Heavenliness:</strong> {draft.happiness} / 10</p>

          {mode === 'text' ? (
            <p className="whitespace-pre-wrap">{draft.situation}</p>
          ) : (
            audioUrl && <audio controls src={audioUrl} className="w-full" />
          )}

          {(draft.dob || draft.tob || draft.pob) && (
            <p>
              <strong>Birth context:</strong>{' '}
              {[draft.dob, draft.tob, draft.pob].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>

        <div className="flex gap-3">
          <button onClick={() => setShowPreview(false)} className="btn-secondary">
            Back
          </button>
          <button onClick={submitForm} disabled={submitting} className="btn-primary">
            {submitting ? 'Submitting…' : 'Confirm & Submit'}
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Main ---------------- */
  return (
    <div className="max-w-2xl mx-auto p-4 md:p-0"> {/* Increased max-w and added padding */}
      <div className="card p-8 bg-gradient-to-br from-white via-rose-50/60 to-indigo-50/40"> {/* Full width card */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <p className="step-label">
              Step {step + 1} of {TOTAL_STEPS}
            </p>
            <h1 className="text-xl font-serif text-slate-900">
              Explain Me
            </h1>
          </div>
          <div className="w-28 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 transition-all"
              style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-5 w-full" // Ensure full width
          >
            {/* STEP 0: Name */}
            {step === 0 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  What should we call you?
                </h2>
                <input
                  className="input w-full"
                  placeholder="Your name"
                  value={draft.name}
                  onChange={(e) =>
                    setDraft({ ...draft, name: e.target.value })
                  }
                />
                
<input
  type="email"
  className="input w-full h-12 px-4 py-3 border-2 border-slate-200 rounded-xl mt-3"
  placeholder="Your email (required for insights)"
  value={draft.email}
  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
/>

                <button onClick={next} className="btn-primary ml-auto block">
                  Continue
                </button>
              </>
            )}

            {/* STEP 1: Mode */}
            {step === 1 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  How would you like to share?
                </h2>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button onClick={() => { setMode('text'); next(); }} className="btn-secondary w-full">
                    Write
                  </button>
                  <button onClick={() => { setMode('audio'); next(); }} className="btn-secondary w-full">
                    Record voice
                  </button>
                </div>
              </>
            )}

            {/* STEP 2: Situation */}
            {step === 2 && (
  <>
    <h2 className="text-xl font-serif text-indigo-800">
      What's been weighing on you?
    </h2>
    
    {/* Show character requirement clearly */}
    <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
      <p className="text-xs text-amber-800">
        {mode === 'text' 
          ? `${draft.situation.trim().length}/20 characters` 
          : 'Ready to record or write'
        }
      </p>
    </div>

    {mode === 'text' ? (
      <textarea
        rows={6}
        className="textarea w-full resize-none border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
        value={draft.situation}
        onChange={(e) =>
          setDraft({ ...draft, situation: e.target.value })
        }
        placeholder="Tell us about your situation (20+ characters to continue)...please share as many details as possible so that we can provide a deeper analysis of your situation."
      />
    ) : (
      <>
        {!recording ? (
          <button 
            onClick={startRecording} 
            className="btn-primary text-center w-full h-16 flex items-center justify-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg"
          >
            🎤 Start recording
          </button>
        ) : (
          <button 
            onClick={stopRecording} 
            className="btn-secondary text-center w-full h-16 flex items-center justify-center bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-xl shadow-lg"
          >
            ⏹️ Stop recording
          </button>
        )}
      </>
    )}

    <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
      <button 
        type="button"
        onClick={(e) => {
          e.preventDefault(); 
          back();
        }} 
        className="px-6 py-3 text-slate-600 hover:text-slate-900 font-medium"
      >
        Back
      </button>
      <button 
        type="button"
        onClick={(e) => {
          e.preventDefault();
          console.log('Step 2 → Step 3, situation length:', draft.situation.trim().length);
          next();
        }} 
        disabled={mode === 'text' && draft.situation.trim().length < 20}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-slate-300 disabled:to-slate-400 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:cursor-not-allowed disabled:shadow-none pointer-events-auto"
      >
        Continue →
      </button>
    </div>
  </>
)}

            {/* STEP 3: Happiness Slider (NEW) */}
            {step === 3 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  How heavenly does it feel right now? (1-10)
                </h2>
                <p className="text-sm text-slate-600">
                  Rate your current happiness level. This helps contextualize your situation.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                    <span>Heavy / Low</span>
                    <span>{draft.happiness}/10</span>
                    <span>Heavenly / High</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={draft.happiness}
                    onChange={(e) => setDraft({ ...draft, happiness: parseInt(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-600"
                  />
                </div>
                <div className="flex justify-between">
                  <button onClick={back} className="btn-ghost">Back</button>
                  <button onClick={next} className="btn-primary">
                    Continue
                  </button>
                </div>
              </>
            )}

            {/* STEP 4: Birth context (MOVED & OPTIONAL) */}
            

{step === 4 && (
  <>
    <div className="space-y-1 mb-6">
      <h2 className="text-xl font-serif text-indigo-800">
        Optional: Birth context
      </h2>
      <p className="text-sm text-slate-600">
        Carl Jung used precise timing to map psychological archetypes and life phases—<br/>
        a tool for deeper pattern recognition, not prediction.
      </p>
    </div>

    <div className="space-y-3">
      {/* Date */}
      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Date of Birth</label>
        <input 
          type="date" 
          className="w-full h-12 px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 bg-white shadow-sm transition-all duration-200 placeholder-slate-400"
          value={draft.dob}
          onChange={(e) => setDraft({ ...draft, dob: e.target.value })}
        />
      </div>

      {/* Time */}
      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Time of Birth (optional)</label>
        <input 
          type="time" 
          className="w-full h-12 px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 bg-white shadow-sm transition-all duration-200 placeholder-slate-400"
          value={draft.tob}
          onChange={(e) => setDraft({ ...draft, tob: e.target.value })}
        />
      </div>

      {/* Place */}
      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">Place of Birth (City, Country)</label>
        <input
          className="w-full h-12 px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 bg-white shadow-sm transition-all duration-200 placeholder-slate-400"
          placeholder="e.g., Mumbai, India"
          value={draft.pob}
          onChange={(e) => setDraft({ ...draft, pob: e.target.value })}
        />
      </div>
    </div>

    {/* Privacy note */}
    <div className="mt-6 p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl">
      <p className="text-xs text-slate-600 leading-relaxed">
        <span className="font-semibold text-indigo-800">Your privacy:</span> Birth details stay private to your account. 
        Never shared, sold, or used for marketing. Processed only for personalized insights, then deleted after analysis.
      </p>
    </div>

    <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
      <button 
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('🔙 Back from birth step');
          back();
        }} 
        className="px-6 py-3 text-slate-600 hover:text-slate-900 font-medium transition-colors pointer-events-auto"
      >
        Back
      </button>
      <button 
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('➡️ Continue from birth step to happiness slider');
          next();
        }} 
        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 pointer-events-auto active:translate-y-0"
      >
        Continue →
      </button>
    </div>
  </>
)}


            {/* STEP 5: Previous attempts */}
            {step === 5 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  What have you tried so far?
                </h2>
                <p className="text-sm text-slate-600 mb-4">
                  Therapy, books, friends? What worked or didn't?
                </p>
                <textarea
                  rows={4}
                  className="textarea w-full resize-none"
                  value={draft.attempts}
                  onChange={(e) =>
                    setDraft({ ...draft, attempts: e.target.value })
                  }
                  placeholder="e.g., 'Talked to friends, read self-help books, tried meditation apps...'"
                />
                <div className="flex justify-between">
                  <button onClick={back} className="btn-ghost">Back</button>
                  <button onClick={next} className="btn-primary">
                    Continue
                  </button>
                </div>
              </>
            )}

            {/* STEP 6: What do you hope for */}
            {step === 6 && (
              <>
                <h2 className="text-xl font-serif text-indigo-800">
                  What clarity do you hope for?
                </h2>
                <p className="text-sm text-slate-600 mb-4">
                  Best outcome from this insight?
                </p>
                <textarea
                  rows={4}
                  className="textarea w-full resize-none"
                  value={draft.clarityHope}
                  onChange={(e) =>
                    setDraft({ ...draft, clarityHope: e.target.value })
                  }
                  placeholder="e.g., 'Understand why I feel stuck, clear next steps...'"
                />
                <div className="flex justify-between">
                  <button onClick={back} className="btn-ghost">Back</button>
                  <button onClick={goToPreview} className="btn-primary">
                    Preview & Submit
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
