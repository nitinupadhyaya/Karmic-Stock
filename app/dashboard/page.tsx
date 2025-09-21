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
  id: number;
  habit_id: number;
  stage: number;
  start_date: string;
  habits: {
    name: string;
    description: string;
    stage: number;
  };
};

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [selectedHabitId, setSelectedHabitId] = useState<number | null>(null);
  const [mood, setMood] = useState<string | null>(null);
  const [currentHabit, setCurrentHabit] = useState<UserHabit | null>(null);

  // ✅ Fetch all habits from DB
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

  // ✅ Fetch user's current habit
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

      if (error) {
        console.error("Error fetching current habit:", error.message);
      }
      if (data) {
        setCurrentHabit(data as UserHabit);
        setSelectedHabitId(data.habit_id);
      }
    };

    fetchCurrentHabit();
  }, []);

  // ✅ Mood check-in
  const logMood = async (emoji: string) => {
    setMood(emoji);
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;

    const { error } = await supabase.from("mood_checkins").insert([
      {
        user_id: user.id,
        mood: emoji,
      },
    ]);
    if (error) console.error("Mood insert failed", error.message);
  };

  // ✅ Lock a habit (must pass the full Habit object)
  const lockHabit = async (habit: Habit) => {
    console.log("Locking habit:", habit);
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;

    const { error } = await supabase.from("user_habits").insert([
      {
        user_id: user.id,
        habit_id: habit.id,
        stage: habit.stage, // ✅ stage included now
        start_date: new Date().toISOString(),
      },
    ]);

    if (error) {
      console.error("Lock habit failed", error.message);
    } else {
      setSelectedHabitId(habit.id);
      setCurrentHabit({
        id: -1, // temporary client-side
        habit_id: habit.id,
        stage: habit.stage,
        start_date: new Date().toISOString(),
        habits: {
          name: habit.name,
          description: habit.description,
          stage: habit.stage,
        },
      });
    }
  };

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
            Selected on: {new Date(currentHabit.start_date).toLocaleString()}
          </p>

          {/* Days remaining */}
          <p className="text-sm text-emerald-600 mt-2">
            Days left until next selection:{" "}
            {Math.max(
              0,
              6 -
                Math.floor(
                  (Date.now() -
                    new Date(currentHabit.start_date).getTime()) /
                    (1000 * 60 * 60 * 24)
                )
            )}
          </p>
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
          const isLocked = stage > 1; // keep stage 2 & 3 locked for now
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

                {/* ✅ Habits */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {habits
                    .filter((h) => h.stage === stage)
                    .map((habit) => (
                      <div
                        key={habit.id}
                        onClick={() => !isLocked && lockHabit(habit)}
                        className={`p-4 rounded-xl border cursor-pointer transition
                          ${
                            isLocked
                              ? "cursor-not-allowed"
                              : "hover:bg-emerald-50"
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

        {/* Vertical timeline dots */}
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

