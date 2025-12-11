'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
//import { createClient, type User } from '@supabase/supabase-js';
//import { createServerClient } from '@/lib/supabase/serverClient';
import { browserClient } from "@/lib/supabase/browserClient";

import type {User } from '@supabase/supabase-js';

import Link from 'next/link';
import { AIInsight } from '@/lib/ai-insights';
import type { Database } from '@/types/supabase';


type DailyCheckinRow = Database['public']['Tables']['daily_checkins']['Row'];


interface DayContent {
  day: number;
  title: string;
  lesson: string;
  checkinQuestions: Array<{
    label: string;
    key: string;
    type: string;
    min?: number;
    max?: number;
  }>;
}



const supabase = browserClient;


type FormValue = string | number | undefined;
type FormData = Record<string, FormValue>;


// Explicit loader so Next/Vercel bundle all JSON files
async function loadDayContent(week: number, day: number): Promise<DayContent> {
  switch (`${week}-${day}`) {
    // WEEK 1
    case '1-1':
      return (await import('@/content/relationship-grief/week1/day1.json')).default;
    case '1-2':
      return (await import('@/content/relationship-grief/week1/day2.json')).default;
    case '1-3':
      return (await import('@/content/relationship-grief/week1/day3.json')).default;
    case '1-4':
      return (await import('@/content/relationship-grief/week1/day4.json')).default;
    case '1-5':
      return (await import('@/content/relationship-grief/week1/day5.json')).default;
    case '1-6':
      return (await import('@/content/relationship-grief/week1/day6.json')).default;
    case '1-7':
      return (await import('@/content/relationship-grief/week1/day7.json')).default;

    // WEEK 2
    case '2-1':
      return (await import('@/content/relationship-grief/week2/day1.json')).default;

    // FALLBACK
    default:
      return (await import('@/content/relationship-grief/week1/day1.json')).default;
  }
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);    
  const [displayName, setDisplayName] = useState('User');
  const [dayContent, setDayContent] = useState<DayContent | null>(null);
  //const [formData, setFormData] = useState<Record<string, any>>({});
  
  type FormValue = string | number | undefined;
  type FormData = Record<string, FormValue>;

  const [formData, setFormData] = useState<FormData>({} as FormData);
 

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [checkinsCompleted, setCheckinsCompleted] = useState(0);
  const [isTrialActive, setIsTrialActive] = useState(true);
  const [trialDaysLeft, setTrialDaysLeft] = useState(7);
  const [isPaidUser, setIsPaidUser] = useState(false);
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [generatingInsight, setGeneratingInsight] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(1);
  const [currentDay, setCurrentDay] = useState(1);
  const [totalCheckins, setTotalCheckins] = useState(0);

  

  // INITIALIZE USER + TRIAL
  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        window.location.href = '/';
        return;
      }

      setUser(session.user);
      setDisplayName(
        session.user.user_metadata?.full_name ||
        (session.user.email?.split('@')[0] || 'User')
          .replace(/[^a-zA-Z]/g, ' ')
          .split(' ')
          .map(w => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ') ||
        'User'
      );

      await supabase.from('program_enrollments').upsert({
        user_id: session.user.id,
        program_code: 'relationship_grief_v1',
        pricing_tier: 'trial',
        trial_started_at: new Date().toISOString(),
        enrolled_at: new Date().toISOString()
      });

      const { data: enrollment } = await supabase
        .from('program_enrollments')
        .select('pricing_tier, trial_started_at, trial_completed, paid_upgrade')
        .eq('user_id', session.user.id)
        .eq('program_code', 'relationship_grief_v1')
        .single();

      if (enrollment) {
        const trialStart = enrollment.trial_started_at;
        const daysPassed = trialStart
          ? (new Date().getTime() - new Date(trialStart).getTime()) / (1000 * 60 * 60 * 24)
          : 0;

        const trialExpired = daysPassed > 7;
        setIsTrialActive(!trialExpired && !enrollment.paid_upgrade);
        setTrialDaysLeft(trialExpired ? 0 : Math.max(0, 7 - Math.floor(daysPassed)));
        setIsPaidUser(!!enrollment.paid_upgrade);

        if (trialExpired && !enrollment.trial_completed) {
          await supabase
            .from('program_enrollments')
            .update({ trial_completed: true })
            .eq('user_id', session.user.id)
            .eq('program_code', 'relationship_grief_v1');
        }
      }

       // Load last seen week/day
      const { data: progress } = await supabase
        .from('user_progress')
        .select('current_week, current_day')
        .eq('user_id', session.user.id)
        .eq('program_code', 'relationship_grief_v1')
        .maybeSingle();

      if (progress?.current_week && progress?.current_day) {
        setCurrentWeek(progress.current_week);
        setCurrentDay(progress.current_day);
      }

      setLoading(false);
    };
    init();
  }, []);

  // DYNAMIC CONTENT LOADING (Vercel-safe)
  useEffect(() => {
    if (!user || loading) return;

    const load = async () => {
      try {
        const content = await loadDayContent(currentWeek, currentDay);
        setDayContent(content);
        setTotalCheckins(content.checkinQuestions.length);
      } catch (e) {
        console.error(
          `Content load failed for week${currentWeek}/day${currentDay}:`,
          e
        );
        try {
          const fallback = await loadDayContent(1, 1);
          setDayContent(fallback);
          setTotalCheckins(fallback.checkinQuestions.length);
        } catch {
          setDayContent(null);
          setTotalCheckins(5);
        }
      }
    };

    void load();
  }, [currentWeek, currentDay, user, loading]);

  // Load stored AI insight for paid users when week/day changes
  useEffect(() => {
    if (!user || loading || !isPaidUser) return;

    const loadInsight = async () => {
      const { data } = await supabase
        .from('daily_insights')
        .select('gita_insight, psychology_nudge, actionable_step, encouragement')
        .eq('user_id', user.id)
        .eq('program_code', 'relationship_grief_v1')
        .eq('week', currentWeek)
        .eq('day_number', currentDay)
        .maybeSingle();

      if (data) {
        setAiInsight(data as AIInsight);
      } else {
        setAiInsight(null);
      }
    };

    void loadInsight();
  }, [user, loading, isPaidUser, currentWeek, currentDay]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-rose-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-14 h-14 border-[3px] border-amber-200 border-t-amber-500 rounded-full"
        />
      </div>
    );
  }


  if (!user || !dayContent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-rose-50">
        <div className="text-center p-8 bg-white/90 rounded-3xl shadow-2xl border border-amber-100/60">
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-3 tracking-tight">
            Loading your Recovery Lab...
          </h2>
          <p className="text-slate-600 text-lg">
            Preparing today&apos;s practice for you.
          </p>
        </div>
      </div>
    );
  }

  // SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {

      const { error: checkinError, data: savedCheckin } = await supabase
      .from('daily_checkins')
      .upsert({
      user_id: user.id,
      program_code: 'relationship_grief_v1',
      week: currentWeek,
      day_number: currentDay,
      ...formData,
    })
    .select('*');

      
      const checkinRows = savedCheckin as DailyCheckinRow[] | null;

if (checkinError) {
  alert(`Save failed: ${checkinError.message}`);
  setSubmitting(false);
  return;
}

setSubmitting(false);
setFormData({});



      const { data: newProgress } = await supabase
        .from('weekly_progress')
        .select('checkins_completed')
        .eq('user_id', user.id)
        .eq('week', currentWeek)
        .single();
      setCheckinsCompleted(newProgress?.checkins_completed || 0);

      // Save last seen day/week so next login resumes here
      await supabase.from('user_progress').upsert({
        user_id: user.id,
        program_code: 'relationship_grief_v1',
        current_week: currentWeek,
        current_day: currentDay,
        updated_at: new Date().toISOString(),
      });

      // AI insights for premium users
      
      if ((isPaidUser || (currentWeek === 1 && currentDay === 7)) && checkinRows && checkinRows[0]) {
        const checkinRow = checkinRows[0];

        setGeneratingInsight(true);
        try {
          const { analyzeCheckin } = await import('@/lib/ai-insights');
          const insight = await analyzeCheckin(checkinRow);
          setAiInsight(insight);
          
          if (isPaidUser) {
          const { error: insightError } = await supabase
            .from('daily_insights')
            .upsert({
              user_id: user.id,
              program_code: 'relationship_grief_v1',
              week: currentWeek,
              day_number: currentDay,
              checkin_id: checkinRow.id,
              gita_insight: insight.gita_insight,
              psychology_nudge: insight.psychology_nudge,
              actionable_step: insight.actionable_step,
              encouragement: insight.encouragement,
            });

          if (insightError) {
            console.error('Failed to store daily_insights:', insightError);
          }
         }  
        } catch (err) {
          console.error('AI failed:', err);
        }
        setGeneratingInsight(false);
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again.');
      setSubmitting(false);
    }finally {
    setGeneratingInsight(false);
  }
  };

  // NEXT / PREV handlers (still purely client state; progress save happens on submit)
  const goPrevDay = () => {
    setCurrentDay((prev) => Math.max(1, prev - 1));
  };

  const goNextDay = () => {
  // If trial user and trial is over, do nothing
  if (!isPaidUser && !isTrialActive) {
    return;
  }

  // trial or paid logic for week/day
  if (currentWeek === 1 && currentDay < 7) {
    setCurrentDay((prev) => prev + 1);
  } else if (currentWeek === 1 && currentDay === 7) {
    // if paid, allow moving to week 2, if trial, stop here
    if (isPaidUser) {
      setCurrentWeek(2);
      setCurrentDay(1);
    }
    // if not paid, don't advance
  } else {
    // optionally extend for later weeks
  }
};

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40 py-12">
      <div className="max-w-5xl mx-auto space-y-10 px-4 lg:px-6">
        {/* Top breadcrumb / trust line */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm text-slate-500">
          <div>
            Recovery Lab · Week {currentWeek} · Day {currentDay}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Built in India · Gita + CBT</span>
          </div>
        </div>

        {/* Welcome + status */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_24px_80px_rgba(15,23,42,0.12)] border border-amber-100/70 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-20 w-64 h-64 bg-amber-200/25 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-20 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl" />

          <div className="relative z-10 space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight text-slate-900">
                Welcome back,
                <span className="block md:inline ml-1 bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent font-black">
                  {` ${displayName}`}
                </span>
              </h1>
              <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
                Your breakup recovery lab for today is ready. One focused lesson, one deep check‑in, one AI insight.
              </p>
            </div>

            {/* Day navigation + progress */}
            <div className="flex flex-col gap-4 items-center">
              <div className="inline-flex items-center gap-3 bg-amber-50/80 border border-amber-100/80 rounded-2xl px-5 py-2 text-xs font-semibold tracking-wide text-amber-800 uppercase">
                <span>Today&apos;s Path</span>
                <span className="w-1 h-1 rounded-full bg-amber-400" />
                <span>Week {currentWeek}</span>
                <span className="w-1 h-1 rounded-full bg-amber-400" />
                <span>Day {currentDay}</span>
              </div>

              <div className="flex items-center justify-center gap-3 md:gap-6">
                <button
                  onClick={goPrevDay}
                  disabled={currentWeek === 1 && currentDay === 1}
                  //onClick={() => setCurrentDay(Math.max(1, currentDay - 1))}
                  //disabled={currentDay === 1}
                  className="px-4 md:px-5 py-2 md:py-2.5 bg-white/90 border border-amber-100 rounded-2xl text-sm md:text-base font-semibold text-amber-800 shadow-sm hover:shadow-md hover:bg-amber-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  ← Previous
                </button>

                <div className="text-xl md:text-2xl font-black bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent tracking-tight">
                  Week {currentWeek} • Day {currentDay}
                </div>

                <button
                  //onClick={() => setCurrentDay(currentDay + 1)}
                  onClick={goNextDay}
                  disabled={
                    !isPaidUser && !isTrialActive // trial ended => block
                  }
                  className="px-4 md:px-5 py-2 md:py-2.5 bg-white/90 border border-amber-100 rounded-2xl text-sm md:text-base font-semibold text-amber-800 shadow-sm hover:shadow-md hover:bg-amber-50 transition-all"
                >
                  Next →
                </button>
              </div>

              <div className="text-sm md:text-base text-slate-600">
                Check‑ins completed today:{' '}
                <span className="font-bold text-amber-700">
                  {checkinsCompleted}/{totalCheckins}
                </span>
              </div>
            </div>

            {/* Trial / premium pill */}
            {isTrialActive ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-4 rounded-3xl flex items-center justify-between gap-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎁</span>
                  <div>
                    <div className="text-sm font-semibold tracking-wide uppercase">
                      Trial Active
                    </div>
                    <div className="text-lg font-bold">
                      {trialDaysLeft} days left in your free Recovery Lab
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : !isPaidUser ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-r from-amber-500 to-rose-500 text-white px-6 py-4 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl"
              >
                <div>
                  <div className="text-sm font-semibold uppercase tracking-wide">
                    Trial ended
                  </div>
                  <p className="text-base md:text-lg">
                    Unlock the full 4‑week lab + AI Wisdom Coach.
                  </p>
                </div>
                <a
                  href="https://rzp.io/l/ecyMsOfAA4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-white text-amber-700 rounded-2xl text-sm md:text-base font-bold shadow-lg hover:shadow-xl hover:bg-amber-50 transition-all"
                >
                  Upgrade · ₹999 lifetime
                </a>
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-r from-amber-500 to-rose-500 text-white px-6 py-4 rounded-3xl flex items-center justify-between gap-4 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">👑</span>
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-wide">
                      Premium unlocked
                    </div>
                    <div className="text-lg font-bold">
                      AI Wisdom Coach + full Recovery Lab
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              {!isPaidUser && (
                <a
                  href="https://rzp.io/l/ecyMsOfAA4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-sm md:text-base font-bold text-white rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex flex-col leading-tight">
                    <span>{isTrialActive ? 'Upgrade to Full Program' : 'Unlock AI Coach'}</span>
                    <span className="text-xs opacity-90">₹999 lifetime access</span>
                  </span>
                  <div className="absolute inset-0 bg-white/25 blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </a>
              )}
              <Link
                href="/"
                className="px-8 py-4 border border-amber-200 text-sm md:text-base font-semibold text-amber-800 bg-white/90 backdrop-blur-xl rounded-2xl hover:bg-amber-50 shadow-md hover:shadow-xl transition-all duration-300"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </motion.div>

        {!isPaidUser && !isTrialActive && currentWeek === 1 && currentDay === 7 && (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white/95 rounded-3xl p-6 lg:p-8 shadow-[0_18px_60px_rgba(15,23,42,0.12)] border border-amber-200/80"
  >
    <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-3">
      Your 7‑day Recovery Lab trial has ended
    </h2>
    <p className="text-base md:text-lg text-slate-700 mb-4">
      You’ve completed Week 1. To keep your streak and unlock the full 4‑week program, AI Wisdom Coach, and deeper practices, upgrade once and keep access for life.
    </p>
    <a
      href="https://rzp.io/l/ecyMsOfAA4"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 transition-all"
    >
      Upgrade now · ₹999 lifetime
    </a>
  </motion.div>
)}
 
 {!isPaidUser && !isTrialActive && currentWeek === 1 && currentDay === 7 && aiInsight && (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="mt-6 bg-white/95 rounded-3xl p-6 lg:p-8 shadow-[0_18px_60px_rgba(15,23,42,0.12)] border border-amber-200/80"
  >
    <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-900 mb-2">
      Your Week‑1 healing snapshot
    </h3>
    <p className="text-sm md:text-base text-slate-700 mb-4">
      Here’s a one‑time reflection on your first 7 days. Upgrade to keep getting personalized AI insights every day.
    </p>
    <div className="space-y-3">
      <p className="text-base md:text-lg text-slate-800">
        {aiInsight.psychology_nudge}
      </p>
      <p className="text-base md:text-lg font-semibold text-amber-800">
        Tomorrow’s focus: {aiInsight.actionable_step}
      </p>
    </div>
  </motion.div>
)}


        {/* Lesson */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_22px_70px_rgba(15,23,42,0.10)] border border-amber-100/70"
        >
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-5 flex items-center gap-3 tracking-tight">
            📖 Today&apos;s Lesson · {dayContent.title}
          </h2>
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-3xl">
            {dayContent.lesson}
          </p>
        </motion.div>

        {/* Check-in Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_22px_70px_rgba(15,23,42,0.10)] border border-amber-100/70"
        >
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-10 text-center tracking-tight">
            📊 Daily Check‑in
          </h2>

          <form onSubmit={handleSubmit} className="space-y-7">
            {dayContent.checkinQuestions.map((q, index) => (
              <motion.div
                key={q.key}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 * index }}
                className="space-y-4 p-6 md:p-7 bg-gradient-to-r from-amber-50/60 via-white to-orange-50/60 rounded-3xl border border-amber-200/60 shadow-sm"
              >
                <label className="block text-lg md:text-xl font-semibold text-slate-900 tracking-tight">
                  {q.label}
                </label>
                {q.type === 'scale' ? (
                  <div className="space-y-3">
                    <input
                      type="range"
                      min={q.min || 0}
                      max={q.max || 10}
                      value={formData[q.key] ?? ''}
                      onChange={(e) =>
                        setFormData({ ...formData, [q.key]: +e.target.value })
                      }
                      className="w-full h-2.5 bg-slate-200 rounded-full accent-amber-500"
                    />
                    <div className="flex justify-between text-sm md:text-base font-semibold text-amber-700">
                      <span>{q.min || 0}</span>
                      <span>{formData[q.key] ?? 0}</span>
                      <span>{q.max || 10}</span>
                    </div>
                  </div>
                ) : (
                  <textarea
                    value={formData[q.key] || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, [q.key]: e.target.value })
                    }
                    className="w-full p-5 md:p-6 text-base md:text-lg border border-slate-200 rounded-2xl focus:ring-4 focus:ring-amber-200 focus:border-amber-400 resize-vertical min-h-[120px] bg-white/90 shadow-inner"
                    placeholder="Share what really came up for you today..."
                  />
                )}
              </motion.div>
            ))}

            <motion.button
              whileHover={{ scale: submitting ? 1 : 1.02 }}
              whileTap={{ scale: submitting ? 1 : 0.98 }}
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-white text-lg md:text-xl font-bold py-5 md:py-6 px-10 rounded-3xl shadow-2xl hover:shadow-[0_24px_60px_rgba(248,180,0,0.45)] disabled:opacity-60 transition-all duration-300"
            >
              {submitting ? '🎯 Saving...' : '✅ Save today’s check‑in'}
            </motion.button>
          </form>

          {/* AI Panel - Premium Only */}
          {isPaidUser && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 bg-white/95 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_22px_70px_rgba(15,23,42,0.12)] border border-amber-100/70 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-rose-500/5" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-gradient-to-r from-amber-500 to-rose-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-2xl">
                    🤖
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 tracking-tight">
                      Your AI Wisdom Coach
                    </h3>
                    <p className="text-sm md:text-base text-amber-700 font-semibold">
                      One Gita line · One CBT nudge · One step for tomorrow
                    </p>
                  </div>
                </div>

                {generatingInsight ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 border-[3px] border-amber-200 border-t-amber-500 rounded-full mx-auto mb-4 animate-spin" />
                    <p className="text-base md:text-lg text-slate-600">
                      Analyzing today&apos;s check‑in with Gita + psychology...
                    </p>
                  </div>
                ) : aiInsight ? (
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div className="bg-gradient-to-b from-amber-500/10 to-white p-6 md:p-7 rounded-3xl border border-amber-200/60">
                      <h4 className="text-lg md:text-xl font-semibold text-slate-900 mb-3 tracking-tight">
                        📖 Gita Insight
                      </h4>
                      <p className="text-base md:text-lg text-slate-800 italic">
                        “{aiInsight.gita_insight}”
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-gradient-to-b from-emerald-500/10 to-white p-5 md:p-6 rounded-3xl border border-emerald-200/60">
                        <h5 className="font-semibold text-slate-900 mb-2">
                          🧠 Psychology
                        </h5>
                        <p className="text-base md:text-lg text-slate-800">
                          {aiInsight.psychology_nudge}
                        </p>
                      </div>
                      <div className="bg-gradient-to-b from-blue-500/10 to-white p-5 md:p-6 rounded-3xl border border-blue-200/60">
                        <h5 className="font-semibold text-slate-900 mb-2">
                          🎯 Tomorrow&apos;s micro‑step
                        </h5>
                        <p className="text-base md:text-lg font-semibold text-blue-900">
                          {aiInsight.actionable_step}
                        </p>
                      </div>
                      <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-rose-500/15 p-5 md:p-6 rounded-3xl text-center border border-amber-200/60">
                        <p className="text-base md:text-lg font-bold bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent">
                          {aiInsight.encouragement}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 border-2 border-dashed border-amber-300 rounded-3xl cursor-pointer hover:border-amber-400 hover:bg-amber-50/30 transition-all">
                    <div className="text-5xl mb-4">✨</div>
                    <h4 className="text-xl font-semibold text-slate-800 mb-2">
                      Complete today&apos;s check‑in
                    </h4>
                    <p className="text-base md:text-lg text-amber-700 font-medium">
                      Unlock your personalized Gita + psychology reflection
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export const dynamic = 'force-dynamic';
