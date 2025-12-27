'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { browserClient } from '@/lib/supabase/browserClient';

export default function SankalpaPage() {
  const supabase = browserClient;

  const [user, setUser] = useState<any>(null);
  const [hasActiveSankalpa, setHasActiveSankalpa] = useState(false);

  const [vision, setVision] = useState('');
  const [sankalpa, setSankalpa] = useState('');
  const [sankalpaId, setSankalpaId] = useState<string | null>(null);

  const [thought, setThought] = useState('');
  const [speech, setSpeech] = useState('');
  const [action, setAction] = useState('');

  const [loadingRefine, setLoadingRefine] = useState(false);
  const [saving, setSaving] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const [showReset, setShowReset] = useState(false);
  const [resetInput, setResetInput] = useState('');
  const [resetReflection, setResetReflection] = useState('');
  const [loadingReset, setLoadingReset] = useState(false);

  const [reflection, setReflection] = useState('');
  const [dailySummaries, setDailySummaries] = useState<string[]>([]);
  const [showCompletion, setShowCompletion] = useState(false);

    /* -------------------------------
      Manifestation Toolkit (Sample)
  --------------------------------- */
  type VerseOutput = {
  verse: {
    ref: string;
    text: string;
    translation: string;
  };
  reflection: string;
};

const [toolInsight, setToolInsight] = useState<VerseOutput | null>(null);
const [toolMantra, setToolMantra] = useState<VerseOutput | null>(null);
const [toolAction, setToolAction] = useState<VerseOutput | null>(null);

  const [loadingInsight, setLoadingInsight] = useState(false);
  const [loadingMantra, setLoadingMantra] = useState(false);
  const [loadingActionTool, setLoadingActionTool] = useState(false);


  const [trends, setTrends] = useState<{ thought: string; speech: string; action: string }>({
    thought: '→',
    speech: '→',
    action: '→',
  });

  /* -------------------------------
      Load user + active Sankalpa + daily summaries
  --------------------------------- */
  useEffect(() => {
    async function init() {
      const { data } = await supabase.auth.getUser();
      const currentUser = data?.user;
      setUser(currentUser);

      if (!currentUser) return;

      const { data: sankalpaData } = await supabase
        .from('sankalpas')
        .select('*')
        .eq('user_id', currentUser.id)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (sankalpaData) {
        setSankalpa(sankalpaData.sankalpa);
        setSankalpaId(sankalpaData.id);
        setHasActiveSankalpa(true);
        setAccepted(true);
      }

      if (sankalpaData?.id) {
        const { data: summaries } = await supabase
          .from('sankalpa_tracking')
          .select('reflection, thought_entry, speech_entry, action_entry')
          .eq('sankalpa_id', sankalpaData.id)
          .order('date', { ascending: false })
          .limit(5);

        if (summaries) {
          setDailySummaries(summaries.map((s: any) => s.reflection || ''));
          computeTrends(summaries);
        }
      }
    }

    init();
  }, []);

  /* -------------------------------
      Refine Sankalpa (AI)
  --------------------------------- */
  async function handleRefine() {
    if (!vision.trim()) return;
    setLoadingRefine(true);
    try {
      const res = await fetch('/api/sankalpa/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vision }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error();
      setSankalpa(data.sankalpa);
      setAccepted(false);
    } catch {
      alert('Unable to refine Sankalpa. Please try again.');
    } finally {
      setLoadingRefine(false);
    }
  }

  /* -------------------------------
      Reflect AI
  -------------------------------- */
  async function handleReflect() {
    if (!thought && !speech && !action) {
      alert('Please write at least one entry.');
      return;
    }

    try {
      const res = await fetch('/api/sankalpa/reflect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sankalpa, thought, speech, action }),
      });
      const data = await res.json();
      setReflection(data.reflection);
    } catch {
      alert('Unable to reflect right now.');
    }
  }

    /* -------------------------------
      Manifestation Toolkit Handlers
  --------------------------------- */

  async function generateInsight() {
  setLoadingInsight(true);
  try {
    const res = await fetch('/api/manifestation/insight', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sankalpa,
        thought,
        speech,
        action,
      }),
    });
    const data = await res.json();
    setToolInsight(data);
  } catch {
    alert('Unable to generate insight.');
  } finally {
    setLoadingInsight(false);
  }
}

  async function generateMantra() {
  setLoadingMantra(true);
  try {
    const res = await fetch('/api/manifestation/mantra', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sankalpa,
        thought,
        speech,
        action,
      }),
    });
    const data = await res.json();
    setToolMantra(data);
  } catch {
    alert('Unable to generate mantra.');
  } finally {
    setLoadingMantra(false);
  }
}

  async function generateMicroAction() {
  setLoadingActionTool(true);
  try {
    const res = await fetch('/api/manifestation/micro-action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sankalpa,
        thought,
        speech,
        action,
      }),
    });
    const data = await res.json();
    setToolAction(data);
  } catch {
    alert('Unable to generate action.');
  } finally {
    setLoadingActionTool(false);
  }
}


  /* -------------------------------
      Save Daily Karma
  --------------------------------- */
  async function handleSave() {
    if (!sankalpaId) return;

    setSaving(true);
    try {
      const { error } = await supabase.from('sankalpa_tracking').insert([
        {
          sankalpa_id: sankalpaId,
          thought_entry: thought || null,
          speech_entry: speech || null,
          action_entry: action || null,
          reflection: reflection || null,
        },
      ]);

      if (error) throw error;

      alert('Today’s alignment has been gently recorded.');
      setThought('');
      setSpeech('');
      setAction('');
      setReflection('');
    } catch {
      alert('Unable to save today’s entry.');
    } finally {
      setSaving(false);
    }
  }

  /* -------------------------------
      Karmic Reset
  -------------------------------- */
  async function handleKarmicReset() {
    if (!resetInput.trim()) return;

    setLoadingReset(true);
    try {
      const res = await fetch('/api/karmic-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sankalpa,
          current_state: resetInput,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) throw new Error();
      setResetReflection(data.reflection);
    } catch {
      alert('Unable to reflect right now.');
    } finally {
      setLoadingReset(false);
    }
  }

  /* -------------------------------
      Close Sankalpa
  -------------------------------- */
  async function closeActiveSankalpa() {
    if (!sankalpaId) return;
    const confirmClose = confirm(
      'This will complete your current Sankalpa. You can begin a new one anytime.'
    );
    if (!confirmClose) return;

    await supabase.from('sankalpas').update({ status: 'completed' }).eq('id', sankalpaId);
    setHasActiveSankalpa(false);
    setAccepted(false);
    setSankalpa('');
    setSankalpaId(null);
    setVision('');
  }

  /* -------------------------------
      Compute Trend Arrows
  -------------------------------- */
  function computeTrends(entries: any[]) {
    const today = { thought: thought.length, speech: speech.length, action: action.length };
    const last = entries[0] || {};
    setTrends({
      thought:
        today.thought > (last.thought_entry?.length || 0)
          ? '🔼'
          : today.thought < (last.thought_entry?.length || 0)
          ? '🔽'
          : '→',
      speech:
        today.speech > (last.speech_entry?.length || 0)
          ? '🔼'
          : today.speech < (last.speech_entry?.length || 0)
          ? '🔽'
          : '→',
      action:
        today.action > (last.action_entry?.length || 0)
          ? '🔼'
          : today.action < (last.action_entry?.length || 0)
          ? '🔽'
          : '→',
    });
  }

  function VerseCard({ data }: { data: any }) {
  if (!data) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-5 shadow-sm"
    >
      <p className="text-xs text-slate-500 mb-2">
        {data.verse.ref}
      </p>

      <p className="text-lg text-slate-800 font-semibold mb-2">
        {data.verse.text}
      </p>

      <p className="text-sm italic text-slate-600 mb-4">
        {data.verse.translation}
      </p>

      <div className="border-l-2 border-amber-300 pl-4">
        <p className="text-sm text-slate-700 leading-relaxed">
          {data.reflection}
        </p>
      </div>
    </motion.div>
  );
}


  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-16 text-slate-800">

        {/* HERO */}
        <section className="mb-20 text-center">
          <h1 className="text-3xl font-semibold mb-4 text-amber-700">Sankalpa Manifestation</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Clarity, consistency, and reduced inner friction — not magical thinking.
          </p>
          <div className="mt-6">
            <a
              href="/how-sankalpa-works"
              className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-gradient-to-r from-rose-100 to-rose-300 px-5 py-2 text-sm text-amber-700 hover:bg-amber-50 shadow-sm transition"
            >
              🌱 How Sankalpa Works
            </a>
          </div>
        </section>

        {/* CREATION MODE */}
        {!hasActiveSankalpa && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-20"
          >
            <h2 className="text-2xl font-semibold mb-3">1. Let us set your manifestation clearly</h2>
            <textarea
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              placeholder="What kind of person are you becoming? What feels meaningful to align with now?"
              className="w-full rounded-xl border border-slate-300 p-4 min-h-[110px]"
            />
            <button
              onClick={handleRefine}
              disabled={loadingRefine}
              className="mt-4 rounded-xl bg-amber-500 text-white px-6 py-3 shadow-md hover:bg-amber-600 transition-all duration-200"
            >
              {loadingRefine ? 'Refining…' : 'Clarify into a Sankalpa'}
            </button>
          </motion.section>
        )}

        {/* REVIEW MODE */}
        {sankalpa && !accepted && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-20">
            <h2 className="text-2xl font-semibold mb-3">2. Your Sankalpa</h2>
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-5 shadow-sm">
              <p className="italic">{sankalpa}</p>
            </div>
            <div className="mt-6 flex gap-4 flex-wrap">
              <button
                onClick={() => setAccepted(true)}
                className="rounded-xl bg-amber-600 text-white px-6 py-3 shadow-md hover:bg-amber-700 transition"
              >
                This resonates
              </button>
              <button
                onClick={() => setSankalpa('')}
                className="rounded-xl border px-6 py-3 shadow-sm hover:bg-amber-50 transition"
              >
                Refine further
              </button>
            </div>
          </motion.section>
        )}

        {/* LIVING MODE */}
        {accepted && (
          <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-20">
            <h2 className="text-2xl font-semibold mb-4">Your Active Sankalpa</h2>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 mb-10 shadow-sm">
              <p className="italic text-slate-800">{sankalpa}</p>
            </div>

            {/* DAILY KARMA */}
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-2 text-slate-800">The Daily Karma</h2>
              <p className="text-sm text-slate-600 mb-6 max-w-2xl">
                Observe without judgment across Thought, Speech, and Action. Awareness, not evaluation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Thought */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-200 bg-rose-50 p-5 shadow-md">
                  <h3 className="text-lg font-semibold text-slate-800 mb-1">
                    Thought Karma <span className={trends.thought === '🔼' ? 'text-green-500' : trends.thought === '🔽' ? 'text-red-500' : 'text-gray-400'}>{trends.thought}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mb-2">Inner narratives & mental loops</p>
                  <textarea
                    placeholder="What patterns of thinking did I repeatedly return to today?"
                    value={thought}
                    onChange={(e) => setThought(e.target.value)}
                    className="w-full min-h-[110px] rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-amber-300 focus:outline-none"
                  />
                </motion.div>

                {/* Speech */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-200 bg-teal-50 p-5 shadow-md">
                  <h3 className="text-lg font-semibold text-slate-800 mb-1">
                    Speech Karma <span className={trends.speech === '🔼' ? 'text-green-500' : trends.speech === '🔽' ? 'text-red-500' : 'text-gray-400'}>{trends.speech}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mb-2">Words or inner dialogue that shaped today</p>
                  <textarea
                    placeholder="What words, conversations, or self-talk stood out?"
                    value={speech}
                    onChange={(e) => setSpeech(e.target.value)}
                    className="w-full min-h-[110px] rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-amber-300 focus:outline-none"
                  />
                </motion.div>

                {/* Action */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-200 bg-lavender-50 p-5 shadow-md">
                  <h3 className="text-lg font-semibold text-slate-800 mb-1">
                    Action Karma <span className={trends.action === '🔼' ? 'text-green-500' : trends.action === '🔽' ? 'text-red-500' : 'text-gray-400'}>{trends.action}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mb-2">Observable actions, even subtle ones</p>
                  <textarea
                    placeholder="What small action moved me toward or away from this Sankalpa?"
                    value={action}
                    onChange={(e) => setAction(e.target.value)}
                    className="w-full min-h-[110px] rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-amber-300 focus:outline-none"
                  />
                </motion.div>
              </div>

              
              {/* REFLECTION + ACTIONS */}
<div className="mt-6 space-y-4">

  {/* Reflect Button */}
  <button
    onClick={handleReflect}
    className="w-full md:w-auto px-6 py-3 bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold rounded-xl shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-300"
  >
    Reflect on today’s alignment
  </button>

  {/* Show AI Reflection */}
  {reflection && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-xl bg-amber-50 border border-amber-200 p-6 shadow-sm"
    >
      <p className="italic text-slate-700 leading-relaxed">{reflection}</p>

      {!user && (
        <div className="mt-4 text-sm text-slate-600">
          <p>Want to track how this alignment evolves over time?</p>
          <button
            onClick={() => (window.location.href = '/auth')}
            className="mt-2 underline text-amber-700 hover:text-amber-800"
          >
            Save & continue this journey
          </button>
        </div>
      )}
    </motion.div>
  )}

  {/* Take Sankalpa only if not committed yet */}
  {!hasActiveSankalpa && reflection && sankalpa && (
    <button
      onClick={() => {
        localStorage.setItem('pendingSankalpa', JSON.stringify({ sankalpa }));
        window.location.href = '/sankalpa/commit';
      }}
      className="w-full md:w-auto mt-2 rounded-xl bg-amber-500 px-6 py-3 text-white shadow-md hover:bg-amber-600 transition"
    >
      Take this Sankalpa (Alpha)
    </button>
  )}

  {/* Save + Complete only if committed */}
  {hasActiveSankalpa && (
    <div className="flex flex-wrap gap-4 mt-2">
      <button
        onClick={handleSave}
        disabled={saving}
        className="rounded-xl bg-amber-500 px-6 py-3 text-white shadow-md hover:bg-amber-600 transition"
      >
        {saving ? 'Saving…' : 'Save Today’s Alignment'}
      </button>
      <button
        onClick={closeActiveSankalpa}
        className="rounded-xl border px-6 py-3 text-slate-600 shadow-sm hover:bg-slate-50 transition"
      >
        Complete this Sankalpa
      </button>
    </div>
  )}

  {/* MANIFESTATION TOOLKIT */}
{hasActiveSankalpa && (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="mt-20"
  >
    <h2 className="text-2xl font-semibold mb-3 text-slate-800">
      Manifestation Toolkit
    </h2>
    <p className="text-sm text-slate-600 mb-8 max-w-2xl">
      Short daily exercises to support your Sankalpa — not force outcomes.
      Thought aligns clarity, Speech reinforces intention, Action builds momentum.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* INSIGHT — Thought */}
      <div className="rounded-2xl border border-slate-200 bg-rose-50 p-5 shadow-md">
        <h3 className="text-lg font-semibold mb-1">Insight (Thought)</h3>
        <p className="text-xs text-slate-500 mb-3">
          A perspective shift aligned to your Sankalpa
        </p>
        <button
          onClick={generateInsight}
          className="w-full rounded-xl bg-amber-100 px-4 py-2 text-amber-900 shadow-sm hover:bg-amber-200 transition"
        >
          {loadingInsight ? 'Reflecting…' : 'Generate Insight'}
        </button>
        {toolInsight && (
          <p className="mt-4 text-sm italic text-slate-700">
            {toolInsight && <VerseCard data={toolInsight} />}

          </p>
        )}
      </div>

      {/* MANTRA — Speech */}
      <div className="rounded-2xl border border-slate-200 bg-teal-50 p-5 shadow-md">
        <h3 className="text-lg font-semibold mb-1">Mantra (Speech)</h3>
        <p className="text-xs text-slate-500 mb-3">
          A short phrase to repeat or contemplate today
        </p>
        <button
          onClick={generateMantra}
          className="w-full rounded-xl bg-amber-100 px-4 py-2 text-amber-900 shadow-sm hover:bg-amber-200 transition"
        >
          {loadingMantra ? 'Composing…' : 'Generate Mantra'}
        </button>
        {toolMantra && (
          <p className="mt-4 text-sm font-medium text-slate-800">
            {toolMantra && <VerseCard data={toolMantra} />}

          </p>
        )}
      </div>

      {/* MICRO-ACTION — Action */}
      <div className="rounded-2xl border border-slate-200 bg-lavender-50 p-5 shadow-md">
        <h3 className="text-lg font-semibold mb-1">Micro-Action (Action)</h3>
        <p className="text-xs text-slate-500 mb-3">
          One small, realistic action for today
        </p>
        <button
          onClick={generateMicroAction}
          className="w-full rounded-xl bg-amber-100 px-4 py-2 text-amber-900 shadow-sm hover:bg-amber-200 transition"
        >
          {loadingActionTool ? 'Thinking…' : 'Suggest Action'}
        </button>
        {toolAction && (
          <p className="mt-4 text-sm text-slate-700">
            {toolAction && <VerseCard data={toolAction} />}

          </p>
        )}
      </div>

    </div>
  </motion.section>
)}


</div>


            </div>

           
            

            
          </motion.section>
        )}
      </div>
    </main>
  );
}
