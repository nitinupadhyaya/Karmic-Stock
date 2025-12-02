'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { createClient, type User } from '@supabase/supabase-js';
import Link from 'next/link';
import { AIInsight } from '@/lib/ai-insights';

// 🟢 ADD THIS FormDataState INTERFACE
interface FormDataState {
  [key: string]: string | number | null | undefined;
}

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

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<FormDataState>({});
  const [displayName, setDisplayName] = useState('User');
  const [dayContent, setDayContent] = useState<DayContent | null>(null);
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

  // 🟢 1. INITIALIZE USER + TRIAL (runs once)
  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        window.location.href = '/';
        return;
      }

      setUser(session.user);
      setDisplayName(session.user.user_metadata?.full_name || 
                     (session.user.email?.split('@')[0] || 'User')
                       .replace(/[^a-zA-Z]/g, ' ')
                       .split(' ')
                       .map(w => w.charAt(0).toUpperCase() + w.slice(1))
                       .join(' ') || 'User');

      // Trial system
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
        const daysPassed = trialStart ? 
          (new Date().getTime() - new Date(trialStart).getTime()) / (1000 * 60 * 60 * 24) : 0;
        
        const trialExpired = daysPassed > 7;
        setIsTrialActive(!trialExpired && !enrollment.paid_upgrade);
        setTrialDaysLeft(trialExpired ? 0 : Math.max(0, 7 - Math.floor(daysPassed)));
        setIsPaidUser(!!enrollment.paid_upgrade);

        if (trialExpired && !enrollment.trial_completed) {
          await supabase.from('program_enrollments').update({ trial_completed: true })
            .eq('user_id', session.user.id).eq('program_code', 'relationship_grief_v1');
        }
      }

      setLoading(false);
    };
    init();
  }, []);

  // 🟢 2. DYNAMIC CONTENT LOADING (runs when day/week changes)
  useEffect(() => {
    if (!user || loading) return;
    
    const loadContent = async () => {
      try {
        const weekPath = `@/content/relationship-grief/week${currentWeek}/day${currentDay}.json`;
        console.log('🔄 Loading:', weekPath); // DEBUG
        const content = (await import(weekPath)).default as DayContent;
        setDayContent(content);
        setTotalCheckins(content.checkinQuestions.length);
        console.log('✅ Loaded:', content.title); // DEBUG
      } catch (e) {
        console.error(`❌ Content load failed for week${currentWeek}/day${currentDay}:`, e);
        try {
          const fallback = (await import(`@/content/relationship-grief/week1/day1.json`)).default as DayContent;
          setDayContent(fallback);
          setTotalCheckins(fallback.checkinQuestions.length);
        } catch {
          setDayContent(null);
          setTotalCheckins(5);
        }
      }
    };
    loadContent();
  }, [currentWeek, currentDay, user, loading]);

  // Loading states
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} 
        className="w-16 h-16 border-4 border-amber-200 border-t-amber-500 rounded-full" />
    </div>;
  }

  if (!user || !dayContent) {
    return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      <div className="text-center p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Loading your program...</h2>
        <p className="text-gray-600">Please wait while we prepare your personalized journey.</p>
      </div>
    </div>;
  }

  // 🟢 3. DYNAMIC FORM SUBMIT (uses current day/week)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    console.log('🔥 SAVING for Week', currentWeek, 'Day', currentDay, formData);

    try {
      const { error: checkinError, data: savedCheckin } = await supabase
        .from('daily_checkins')
        .upsert({
          user_id: user.id,
          program_code: 'relationship_grief_v1',
          week: currentWeek,        // 🆕 DYNAMIC
          day_number: currentDay,   // 🆕 DYNAMIC
          ...formData,              // 🆕 ALL form fields
        });

      console.log('📊 SAVED:', { checkinError, savedCheckin });

      if (checkinError) {
        console.error('❌ ERROR:', checkinError);
        alert(`❌ Save failed: ${checkinError.message}`);
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      alert('✅ Check-in saved perfectly!');
      setFormData({});

      // Reload progress for current week
      const { data: newProgress } = await supabase
        .from('weekly_progress')
        .select('checkins_completed')
        .eq('user_id', user.id)
        .eq('week', currentWeek)
        .single();
      setCheckinsCompleted(newProgress?.checkins_completed || 0);

      // AI for premium
      if (isPaidUser && savedCheckin?.[0]) {
        setGeneratingInsight(true);
        try {
          const { analyzeCheckin } = await import('@/lib/ai-insights');
          const insight = await analyzeCheckin(savedCheckin[0]);
          setAiInsight(insight);
        } catch (e) {
          console.error('AI failed:', e);
        }
        setGeneratingInsight(false);
      }
    } catch (error) {
      console.error('💥 ERROR:', error);
      alert('💥 Check console');
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-12">
      <div className="max-w-4xl mx-auto space-y-12 px-6">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-white/95 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-amber-100/50">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 mb-4 tracking-tight">
              Welcome back, <span className="font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">{displayName}</span>!
            </h1>

            {/* 🆕 DYNAMIC DAY NAVIGATION */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <button 
                onClick={() => setCurrentDay(Math.max(1, currentDay-1))}
                disabled={currentDay === 1}
                className="px-6 py-3 bg-amber-100 hover:bg-amber-200 disabled:opacity-50 text-lg font-bold rounded-xl shadow-md transition-all"
              >
                ← Previous
              </button>
              
              <div className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent drop-shadow-lg">
                Week {currentWeek} • Day {currentDay}
              </div>
              
              <button 
                onClick={() => setCurrentDay(currentDay+1)}
                className="px-6 py-3 bg-amber-100 hover:bg-amber-200 text-lg font-bold rounded-xl shadow-md transition-all"
              >
                Next →
              </button>
            </div>

            <div className="text-xl text-gray-600 mb-8">
              Check-ins: <span className="font-bold text-amber-600">{checkinsCompleted}/{totalCheckins}</span>
            </div>
            
            {/* Trial Status - CLEANED UP */}
            {isTrialActive ? (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-6 rounded-2xl mb-8 shadow-xl">
                <div className="flex items-center justify-center gap-4">
                  <span className="text-2xl">🎁</span>
                  <div><div className="text-xl font-bold">Trial Active!</div><div className="text-lg">{trialDaysLeft} days left</div></div>
                </div>
              </motion.div>
            ) : !isPaidUser ? (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-6 rounded-2xl mb-8 border-l-8 border-yellow-300 shadow-xl">
                <div className="flex items-center justify-between">
                  <div><h3 className="text-xl font-bold">⚠️ Trial Ended</h3><p>Unlock AI Coach + Full Program</p></div>
                  <a href="https://rzp.io/l/ecyMsOfAA4" target="_blank" rel="noopener noreferrer" className="bg-white text-amber-700 px-6 py-3 font-bold rounded-xl shadow-lg">Upgrade ₹999</a>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-6 rounded-2xl mb-8 shadow-xl">
                <div className="flex items-center justify-center gap-4">
                  <span className="text-2xl">👑</span>
                  <div className="text-center"><div className="text-xl font-bold">Premium + AI Coach</div></div>
                </div>
              </motion.div>
            )}

            {/* Buttons */}
            <div className="inline-flex gap-4 flex-col sm:flex-row justify-center">
              {!isPaidUser && (
                <a href="https://rzp.io/l/ecyMsOfAA4" target="_blank" rel="noopener noreferrer" className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-lg font-bold text-white rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <span className="relative z-10">{isTrialActive ? '💎 Upgrade Full Program' : '💳 Unlock AI Coach'}<br className="sm:hidden" /><span className="text-sm">₹999 Lifetime</span></span>
                  <div className="absolute inset-0 bg-white/30 blur opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </a>
              )}
              <Link href="/" className="px-8 py-4 border-2 border-amber-300 text-lg font-semibold text-amber-700 bg-white/90 backdrop-blur-xl rounded-2xl hover:bg-amber-50 shadow-xl hover:shadow-2xl transition-all duration-300">← Back to Home</Link>
            </div>
          </div>
        </motion.div>

        {/* Lesson */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white/95 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-amber-100/50">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3 tracking-tight">📖 {dayContent.title}</h2>
          <p className="text-xl text-gray-700 leading-relaxed max-w-3xl">{dayContent.lesson}</p>
        </motion.div>

        {/* Check-in Form */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/95 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-amber-100/50">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center tracking-tight">📊 Daily Check-in</h2>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {dayContent.checkinQuestions.map((q, index) => (
              <motion.div key={q.key} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * index }} className="space-y-4 p-8 bg-gradient-to-r from-amber-50/50 to-orange-50/50 rounded-2xl border border-amber-200/50">
                <label className="block text-xl font-semibold text-gray-900">{q.label}</label>
                {q.type === 'scale' ? (
                  <div className="space-y-4">
                    <input 
                      type="range" 
                      min={q.min || 0} 
                      max={q.max || 10} 
                      value={formData[q.key] || ''} 
                      onChange={(e) => setFormData({...formData, [q.key]: +e.target.value})}
                      className="w-full h-3 accent-amber-500 bg-gray-300 rounded-full shadow-lg" 
                    />
                    <div className="flex justify-between text-lg font-bold text-amber-600">
                      <span>{q.min || 0}</span>
                      <span>{formData[q.key] || 0}</span>
                      <span>{q.max || 10}</span>
                    </div>
                  </div>
                ) : (
                  <textarea 
                    value={formData[q.key] || ''} 
                    onChange={(e) => setFormData({...formData, [q.key]: e.target.value})}
                    className="w-full p-6 text-lg border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-amber-200 focus:border-amber-400 resize-vertical min-h-[120px] shadow-lg" 
                    placeholder="Share your thoughts..."
                  />
                )}
              </motion.div>
            ))}
            
            <motion.button 
              whileHover={{ scale: 1.02 }} 
              whileTap={{ scale: 0.98 }} 
              type="submit" 
              disabled={submitting} 
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xl font-bold py-8 px-12 rounded-3xl shadow-3xl hover:shadow-4xl disabled:opacity-50 transition-all duration-300"
            >
              {submitting ? '🎯 Saving...' : '✅ Save Check-in'}
            </motion.button>
          </form>

          {/* AI Panel - Premium Only */}
          {isPaidUser && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mt-12 bg-white/95 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-amber-100/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-orange-500/5" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-2xl">🤖</div>
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">Your AI Wisdom Coach</h3>
                    <p className="text-xl text-amber-700 font-semibold">Gita + Psychology</p>
                  </div>
                </div>

                {generatingInsight ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 border-4 border-amber-200 border-t-amber-500 rounded-full mx-auto mb-4 animate-spin" />
                    <p className="text-xl text-gray-600">Analyzing with ancient wisdom...</p>
                  </div>
                ) : aiInsight ? (
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div className="bg-gradient-to-b from-amber-500/10 p-8 rounded-2xl border border-amber-200/50">
                      <h4 className="text-xl font-semibold text-gray-900 mb-4 tracking-tight">📖 Gita Wisdom</h4>
                      <p className="text-lg text-gray-800 italic">{aiInsight.gita_insight}</p>
                    </div>
                    <div>
                      <div className="bg-gradient-to-b from-emerald-500/10 p-6 rounded-2xl border border-emerald-200/50 mb-4">
                        <h5 className="font-semibold text-gray-900 mb-2">🧠 Psychology</h5>
                        <p className="text-lg text-gray-800">{aiInsight.psychology_nudge}</p>
                      </div>
                      <div className="bg-gradient-to-b from-blue-500/10 p-6 rounded-2xl border border-blue-200/50 mb-4">
                        <h5 className="font-semibold text-gray-900 mb-2">🎯 Tomorrow</h5>
                        <p className="text-lg font-semibold text-blue-900">{aiInsight.actionable_step}</p>
                      </div>
                      <div className="bg-gradient-to-r from-amber-500/20 p-6 rounded-2xl text-center">
                        <p className="text-xl font-bold text-gray-900 bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">{aiInsight.encouragement}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16 border-2 border-dashed border-amber-300 rounded-3xl p-12 cursor-pointer hover:border-amber-400 transition-all">
                    <div className="text-6xl mb-6 hover:scale-110 transition-transform">✨</div>
                    <h4 className="text-2xl font-bold text-gray-700 mb-4">Complete check-in</h4>
                    <p className="text-lg text-amber-600 font-semibold">Unlock your personalized wisdom</p>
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

