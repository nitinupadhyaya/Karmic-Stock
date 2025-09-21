"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";

type Habit = {
  id: number;
  name: string;
  description: string;
  stage: number;
  type: string;
};

type UserHabit = {
  id: string;
  habit_id: number;
  stage: number;
  start_date: string;
  habits: {
    name: string;
    description: string;
    stage: number;
  };
};

type HabitLog = {
  id: string;
  user_habit_id: string;
  log_date: string;
  credits: number;
  debits: number;
  note?: string;
};

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [selectedHabitId, setSelectedHabitId] = useState<number | null>(null);
  const [mood, setMood] = useState<string | null>(null);
  const [currentHabit, setCurrentHabit] = useState<UserHabit | null>(null);
  const [habitLog, setHabitLog] = useState<HabitLog | null>(null);
  const [note, setNote] = useState("");

  // ✅ Fetch all habits
  useEffect(() => {
    const fetchHabits = async () => {
      const { data, error } = await supabase
        .from("habits")
        .select("*")
        .order("stage", { ascending: true });
      if (error) console.error("Error fetching habits:", error.message);
      if (data) setHabits(data as Habit[]);
    };
    fetchHabits();
  }, []);

  // ✅ Fetch current habit
  useEffect(() => {
    const fetchCurrentHabit = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;
      if (!user) return;

      const { data, error } = await supabase
        .from("user_habits")
        .select("*, habits(name, description, stage)")
        .eq("user_id", user.id)
        .order("start_date", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) console.error("Error fetching current habit:", error.message);
      if (data) {
        setCurrentHabit(data as UserHabit);
        setSelectedHabitId(data.habit_id);
      }
    };
    fetchCurrentHabit();
  }, []);

  // ✅ Fetch today's habit log
  useEffect(() => {
    const fetchLog = async () => {
      if (!currentHabit) return;
      const { data, error } = await supabase
        .from("habit_logs")
        .select("*")
        .eq("user_habit_id", currentHabit.id)
        .eq("log_date", new Date().toISOString().split("T")[0])
        .maybeSingle();

      if (error) console.error("Error fetching habit log:", error.message);
      if (data) {
        setHabitLog(data as HabitLog);
        setNote(data.note || "");
      } else {
        setHabitLog(null);
        setNote("");
      }
    };
    fetchLog();
  }, [currentHabit]);

  // ✅ Mood check-in
  const logMood = async (emoji: string) => {
    setMood(emoji);
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;

    const { error } = await supabase.from("mood_checkins").insert([
      { user_id: user.id, mood: emoji },
    ]);
    if (error) console.error("Mood insert failed", error.message);
  };

  // ✅ Lock a habit
  // ✅ Lock a habit (only if none active or 6 days passed)
const lockHabit = async (habit: Habit) => {
  const { data: userData } = await supabase.auth.getUser();
  const user = userData?.user;
  if (!user) return;

  // if user already has a current habit
  if (currentHabit) {
    const daysPassed = Math.floor(
      (Date.now() - new Date(currentHabit.start_date).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    const daysRemaining = Math.max(0, 6 - daysPassed);

    if (daysRemaining > 0) {
      alert(
        `⏳ You must finish your current habit (${daysRemaining} days left) before selecting another.`
      );
      return;
    }
  }

  // otherwise insert new habit
  const { data, error } = await supabase
    .from("user_habits")
    .insert([
      {
        user_id: user.id,
        habit_id: habit.id,
        stage: habit.stage,
        start_date: new Date().toISOString(),
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Lock habit failed", error.message);
  } else {
    setSelectedHabitId(habit.id);
    setCurrentHabit(data as UserHabit);
  }
};


  // ✅ Update habit log (credit/debit/note)
  // ✅ Update habit log (credit/debit/note)
const updateHabitLog = async (creditsDelta = 0, debitsDelta = 0) => {
  if (!currentHabit) return;

  const today = new Date().toISOString().split("T")[0];
  const newCredits = (habitLog?.credits || 0) + creditsDelta;
  const newDebits = (habitLog?.debits || 0) + debitsDelta;

  const { data, error } = await supabase
    .from("habit_logs")
    .upsert(
      {
        user_habit_id: currentHabit.id,
        log_date: today,
        credits: newCredits,
        debits: newDebits,
        note,
      },
      { onConflict: "user_habit_id,log_date" }
    )
    .select()
    .single();

  if (error) {
    console.error("Error updating log:", error.message);
  }
  if (data) {
    setHabitLog(data as HabitLog);
    if (creditsDelta === 0 && debitsDelta === 0 && note.trim()) {
      // ✅ confirmation for note save
      alert("Note saved successfully ✅");
      setNote(""); // clear field
    }
  }
};


  // ✅ Verse reflection = +6 credits
  const reflectVerse = async () => {
    await updateHabitLog(6, 0);
  };

  // Progress tracker
  const daysPassed = currentHabit
    ? Math.floor(
        (Date.now() - new Date(currentHabit.start_date).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    : 0;
  const daysRemaining = Math.max(0, 6 - daysPassed);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-8">
      {/* ✅ Current Habit */}
      {currentHabit && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow border">
          <h2 className="text-lg font-semibold text-slate-700 mb-2">
            Your Current Habit
          </h2>
          <p className="text-slate-800 font-medium">
            {currentHabit.habits.name} (Stage {currentHabit.habits.stage})
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Started: {new Date(currentHabit.start_date).toLocaleString()}
          </p>

          {/* Progress bar */}
          <div className="w-full bg-slate-200 h-3 rounded mt-4">
            <div
              className="h-3 bg-emerald-500 rounded"
              style={{ width: `${(daysPassed / 6) * 100}%` }}
            />
          </div>
          <p className="text-sm text-emerald-600 mt-2">
            Day {daysPassed + 1} of 6 ({daysRemaining} days left)
          </p>

        {/* Running total */}
        {habitLog && (
        <p className="mt-3 text-sm text-slate-700">
        Total Credits: <span className="text-emerald-600 font-semibold">{habitLog.credits}</span>, 
        Total Debits: <span className="text-rose-600 font-semibold">{habitLog.debits}</span>, 
        Net: <span className="font-bold">{habitLog.credits - habitLog.debits}</span>
        </p>
        )}

          {/* Credit / Debit */}
          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => updateHabitLog(1, 0)}
              className="px-3 py-2 bg-emerald-500 text-white rounded-lg shadow hover:bg-emerald-600"
            >
              + Credit
            </button>
            <button
              onClick={() => updateHabitLog(0, 1)}
              className="px-3 py-2 bg-rose-500 text-white rounded-lg shadow hover:bg-rose-600"
            >
              - Debit
            </button>
          </div>

          {/* Note */}
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a short note about today..."
            className="w-full mt-4 p-2 border rounded-lg text-sm"
          />

          <button
            onClick={() => updateHabitLog(0, 0)}
            className="mt-2 px-4 py-2 bg-slate-600 text-white rounded-lg shadow hover:bg-slate-700"
          >
            Save Note
          </button>

          {/* Verse Reflection */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600 mb-2">
              Reflect on today’s verse for at least 6 minutes to earn bonus
              credits
            </p>
            <button
              onClick={reflectVerse}
              className="px-4 py-2 bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600"
            >
              🌿 Claim +6 Reflection Credits
            </button>
          </div>
        </section>
      )}

      {/* ✅ Mood Check-in */}
      <section className="mb-12 bg-white p-6 rounded-xl shadow border text-center">
        <h2 className="text-xl font-semibold mb-4 text-slate-700">
          How are you feeling today?
        </h2>
        <div className="flex justify-center gap-4">
          {["😃", "🙂", "😐", "😔", "😭"].map((m, i) => (
            <button
              key={i}
              className={`text-3xl hover:scale-110 transition ${
                mood === m ? "ring-2 ring-emerald-500 rounded-lg" : ""
              }`}
              onClick={() => logMood(m)}
            >
              {m}
            </button>
          ))}
        </div>
        {mood && <p className="mt-3 text-emerald-600">Mood logged: {mood}</p>}
      </section>

      {/* ✅ Stages Flow with Habits */}
      <div className="relative w-full max-w-5xl mx-auto">
        {[1, 2, 3].map((stage, idx) => {
          const isLocked = stage > 1; // only Stage 1 open for now
          return (
            <motion.div
              key={stage}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true, amount: 0.3 }}
              className={`mb-20 flex ${
                idx % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`w-[85%] p-6 rounded-2xl shadow-lg border relative 
                  ${isLocked ? "bg-slate-100 opacity-60" : "bg-white"}`}
              >
                <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center">
                  Stage {stage}
                  {isLocked && <span className="ml-2 text-slate-500">🔒</span>}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {habits
                    .filter((h) => h.stage === stage)
                    .map((habit) => (
                      <div
                        key={habit.id}
                        onClick={() => {
                        // only allow click if Stage is unlocked, AND either no habit selected or this is the selected one
                        if (!isLocked && (!selectedHabitId || habit.id === selectedHabitId)) {
                            lockHabit(habit);
                        }
                        }}
                        className={`p-4 rounded-xl border transition
                        ${
                            isLocked || (selectedHabitId && habit.id !== selectedHabitId)
                            ? "cursor-not-allowed opacity-50 bg-slate-100"
                            : "cursor-pointer hover:bg-emerald-50"
                        }
                        ${
                            habit.id === selectedHabitId
                            ? "border-emerald-500 bg-emerald-50"
                            : "border-slate-200 bg-white"
                        }`}
                    >

                        <p className="font-medium text-slate-700">
                          {habit.name}
                        </p>
                        <p className="text-sm text-slate-500 mt-1">
                          {habit.description}
                        </p>
                        {!isLocked && habit.id === selectedHabitId && (
                          <p className="mt-2 text-xs text-emerald-600">
                            ✔ Selected
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Timeline dots */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full flex flex-col justify-between">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className="w-3 h-3 rounded-full bg-emerald-300 opacity-70"
            ></div>
          ))}
        </div>
      </div>
    </main>
  );
}
