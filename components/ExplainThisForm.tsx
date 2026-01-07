'use client';

import { useState, useRef } from 'react';

export function ExplainMeForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [draft, setDraft] = useState<any>(null);
  const [userName, setUserName] = useState('');

  const [mode, setMode] = useState<'text' | 'audio'>('text');
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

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

  /* ---------------- SUCCESS SCREEN ---------------- */

  if (submitted) {
    return (
      <div className="text-center max-w-xl mx-auto py-20">
        <h2 className="text-2xl font-serif text-slate-900 mb-4">
          Thank you, {userName}
        </h2>
        <p className="text-lg text-slate-600 leading-relaxed">
          We’ve received your submission.
          <br />
          Redirecting you to your insight…
        </p>
      </div>
    );
  }

  /* ---------------- PREVIEW SCREEN ---------------- */

  if (showPreview && draft) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <h2 className="text-2xl font-serif text-slate-900">
          Take a moment — this is what we understood
        </h2>

        <div className="bg-slate-50 border rounded-2xl p-6 space-y-4 text-sm">
          <p><b>Name:</b> {draft.name}</p>
          <p><b>Heaviness:</b> {draft.heaviness}/10</p>

          {draft.mode === 'text' && (
            <>
              <p><b>Situation</b><br />{draft.situation}</p>
              <p><b>What you’ve tried</b><br />{draft.attempts || '—'}</p>
              <p><b>Desired clarity</b><br />{draft.clarityHope || '—'}</p>
            </>
          )}

          {draft.mode === 'audio' && audioBlob && (
            <>
              <p><b>Voice note</b></p>
              <audio controls src={URL.createObjectURL(audioBlob)} />
            </>
          )}
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setShowPreview(false)}
            className="px-6 py-3 rounded-xl border text-sm"
          >
            Edit
          </button>

          <button
            type="button"
            disabled={submitting}
            className="px-6 py-3 rounded-xl bg-rose-500 text-white text-sm"
            onClick={async () => {
              setSubmitting(true);

              const formData = new FormData();
              Object.entries(draft).forEach(([k, v]) => {
                if (v !== null && v !== undefined) {
                  formData.append(k, String(v));
                }
              });

              if (draft.mode === 'audio' && audioBlob) {
                formData.append('audio', audioBlob);
              }

              try {
                const res = await fetch('/api/explain-me', {
                  method: 'POST',
                  body: formData,
                });

                if (!res.ok) throw new Error('Submit failed');

                const result = await res.json();
                const requestId = result.id;

                setSubmitted(true);

                // Small UX pause, then redirect
                setTimeout(() => {
                  window.location.href = `/explain-me/insight/${requestId}`;
                }, 1200);

              } catch (err) {
                alert('Submission failed. Please try again.');
                setSubmitting(false);
              }
            }}
          >
            {submitting ? 'Submitting…' : 'Confirm & submit'}
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- FORM ---------------- */

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;

        const draftData = {
          mode,
          input_type: mode,
          name: (form.elements.namedItem('name') as HTMLInputElement).value,
          email: (form.elements.namedItem('email') as HTMLInputElement).value,
          heaviness: Number(
            (form.elements.namedItem('heaviness') as HTMLInputElement).value
          ),
          situation: mode === 'text'
            ? (form.elements.namedItem('situation') as HTMLTextAreaElement)?.value
            : null,
          attempts: mode === 'text'
            ? (form.elements.namedItem('attempts') as HTMLTextAreaElement)?.value
            : null,
          clarityHope: mode === 'text'
            ? (form.elements.namedItem('clarityHope') as HTMLTextAreaElement)?.value
            : null,
        };

        setUserName(draftData.name);
        setDraft(draftData);
        setShowPreview(true);
      }}
    >
      <input
        name="name"
        required
        placeholder="Your name"
        className="w-full rounded-xl border px-4 py-3 text-sm"
      />

      <div className="flex gap-4">
        <button type="button" onClick={() => setMode('text')}
          className={`px-4 py-2 rounded-xl text-sm ${mode === 'text' ? 'bg-slate-800 text-white' : 'bg-slate-100'}`}>
          Write
        </button>
        <button type="button" onClick={() => setMode('audio')}
          className={`px-4 py-2 rounded-xl text-sm ${mode === 'audio' ? 'bg-slate-800 text-white' : 'bg-slate-100'}`}>
          Record voice
        </button>
      </div>

      {mode === 'text' && (
        <>
          <textarea name="situation" required rows={4}
            className="w-full rounded-xl border px-4 py-3 text-sm"
            placeholder="What situation are you feeling stuck in?" />
          <textarea name="attempts" rows={3}
            className="w-full rounded-xl border px-4 py-3 text-sm"
            placeholder="What have you already tried?" />
          <textarea name="clarityHope" rows={3}
            className="w-full rounded-xl border px-4 py-3 text-sm"
            placeholder="What would you hope to understand?" />
        </>
      )}

      {mode === 'audio' && (
        <div>
          {!recording ? (
            <button type="button" onClick={startRecording}
              className="px-4 py-2 rounded-xl bg-slate-800 text-white text-sm">
              🎙 Start recording
            </button>
          ) : (
            <button type="button" onClick={stopRecording}
              className="px-4 py-2 rounded-xl bg-red-500 text-white text-sm">
              ⏹ Stop recording
            </button>
          )}
        </div>
      )}

      <div>
        <label className="text-sm text-slate-700">
          How heavy does this feel? (0 = light, 10 = very heavy)
        </label>
        <input name="heaviness" type="range" min="0" max="10" required className="w-full" />
      </div>

      <input
        name="email"
        type="email"
        required
        placeholder="Email for delivery"
        className="w-full rounded-xl border px-4 py-3 text-sm"
      />

      <button className="w-full px-6 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold">
        Preview before submitting
      </button>
    </form>
  );
}
