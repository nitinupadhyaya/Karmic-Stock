"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

/* -----------------------
   Types
----------------------- */
type Habit = {
  id: string;
  name: string;
  description?: string;
  stage: number;
  type: string;
};

type UserHabitRow = {
  id: string;
  user_id: string;
  habit_id: string;
  stage: number;
  start_date: string;
  end_date?: string | null;
  is_active?: boolean | null;
  shares_allocated?: number | null;
  created_at?: string | null;
  habits?: Habit;
};

type DailyEntryRow = {
  id: string;
  user_id: string;
  user_habit_id?: string | null;
  habit_id?: string | null;
  log_date: string;
  credits: number;
  debits: number;
  mood?: string | null;
  note?: string | null;
  verse_id?: string | null;
  reflected?: boolean | null;
  created_at?: string | null;
};

type UserStockRow = {
  id: string;
  user_id: string;
  user_habit_id?: string | null;
  quantity: number;
  stock_value: number;
  awarded_at: string;
};

type UserStockWithJoin = UserStockRow & {
  user_habits?: {
    habits?: {
      name?: string;
    };
  };
};

type Verse = {
  id: string;
  text: string;
  meaning?: string | null;
  original_verse?: string | null;
  source?: string | null;
};

/* -----------------------
   Demo Stocks with Colors
----------------------- */
const demoStocks: { id: string; habit_name: string; quantity: number; stock_value: number; color: string }[] = [
  { id: "1", habit_name: "Meditation", quantity: 18, stock_value: 1, color: "#3B82F6" },
  { id: "2", habit_name: "Journaling", quantity: 18, stock_value: 1, color: "#F59E0B" },
  { id: "3", habit_name: "Reading", quantity: 18, stock_value: 1, color: "#10B981" },
  { id: "4", habit_name: "Exercise", quantity: 18, stock_value: 1, color: "#EF4444" },
  { id: "5", habit_name: "Mindful Eating", quantity: 18, stock_value: 1, color: "#8B5CF6" },
  { id: "6", habit_name: "Early Sleep", quantity: 18, stock_value: 1, color: "#14B8A6" },
];

/* -----------------------
   Chart Defaults
----------------------- */
const demoPieData = {
  labels: demoStocks.map((s) => s.habit_name),
  datasets: [
    {
      data: demoStocks.map((s) => s.quantity * s.stock_value),
      backgroundColor: demoStocks.map((s) => s.color),
      borderWidth: 1,
    },
  ],
};

const pieOptions: ChartOptions<"pie"> = {
  responsive: true,
  plugins: { legend: { position: "bottom" } },
};

/* -----------------------
   Component
----------------------- */
export default function DashboardPage() {
  // domain data
  const [habits, setHabits] = useState<Habit[]>([]);
  const [currentHabit, setCurrentHabit] = useState<UserHabitRow | null>(null);
  const [dailyEntry, setDailyEntry] = useState<DailyEntryRow | null>(null);
  const [stocks, setStocks] = useState<UserStockWithJoin[]>([]);
  const [totalValue, setTotalValue] = useState<number>(0);

  // UI state
  const [note, setNote] = useState<string>("");
  const [mood, setMood] = useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [verse, setVerse] = useState<Verse | null>(null);
  const [timerSec, setTimerSec] = useState<number>(360);
  const [canClaim, setCanClaim] = useState(false);
  const timerRef = useRef<number | null>(null);

  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

  /* -----------------------
     Utility helpers
  ----------------------- */
  const todayISO = (): string => new Date().toISOString().split("T")[0];

  const getDaysPassed = (startDateStr: string): number =>
    Math.floor((Date.now() - new Date(startDateStr).getTime()) / (1000 * 60 * 60 * 24));

  /* -----------------------
     Fetch / Init Effects
  ----------------------- */
  // fetch portfolio stocks and user habits
  useEffect(() => {
    const fetchPortfolio = async () => {
      const userResp = await supabase.auth.getUser();
      const userId = userResp.data?.user?.id;
      if (!userId) return;

      // Stocks query with join user_habits->habits
      const { data, error } = await supabase
        .from("user_stocks")
        .select("id, quantity, stock_value, awarded_at, user_habits(user_id, habits(name))")
        .eq("user_id", userId);

      if (!error && data) {
        const stocksTyped = data as unknown as UserStockWithJoin[];
        setStocks(stocksTyped);
        setTotalValue(stocksTyped.reduce((acc, s) => acc + s.quantity * s.stock_value, 0));
      } else {
        setStocks([]);
        setTotalValue(0);
      }
    };
    fetchPortfolio();
  }, []);

  // fetch public habits list
  useEffect(() => {
    supabase
      .from("habits")
      .select("*")
      .order("stage", { ascending: true })
      .then((res) => {
        if (res.error) {
          console.error("Error fetching habits:", res.error);
        } else if (res.data) {
          setHabits(res.data as Habit[]);
        }
      });
  }, []);

  // fetch user habits and current active habit
  useEffect(() => {
    const fetchUserHabits = async () => {
      const userResp = await supabase.auth.getUser();
      const userId = userResp.data?.user?.id;
      if (!userId) return;

      const { data, error } = await supabase
        .from("user_habits")
        .select("*, habits(name, description, stage)")
        .eq("user_id", userId)
        .order("start_date", { ascending: false });

      if (!error && data) {
        const userHabitsTyped = data as UserHabitRow[];
        const active = userHabitsTyped.find((uh) => uh.is_active !== false) ?? userHabitsTyped[0] ?? null;
        setCurrentHabit(active);
        setSelectedHabitId(active?.habit_id ?? null);
      }
    };
    fetchUserHabits();
  }, []);

  // fetch daily entry for current habit & day
  useEffect(() => {
    const fetchEntry = async () => {
      if (!currentHabit) {
        setDailyEntry(null);
        setNote("");
        setMood(null);
        return;
      }
      const today = todayISO();
      const { data, error } = await supabase
        .from("daily_entries")
        .select("*")
        .eq("user_habit_id", currentHabit.id)
        .eq("log_date", today)
        .maybeSingle();

      if (!error && data) {
        setDailyEntry(data as DailyEntryRow);
        setNote(data.note ?? "");
        setMood(data.mood ?? null);
      } else {
        setDailyEntry(null);
        setNote("");
        setMood(null);
      }
    };
    fetchEntry();
  }, [currentHabit]);

  /* -----------------------
     Behavior & UI helpers
  ----------------------- */
  const lockHabit = async (habit: Habit) => {
    // Only allow habit picking if no current habit locked or lock expired (6 days)
    if (currentHabit) {
      const daysPassed = getDaysPassed(currentHabit.start_date);
      if (daysPassed < 6) {
        alert(`⏳ You must finish your current habit (${6 - daysPassed} days left) before selecting another.`);
        return;
      }
    }
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId) return;

    const { data, error } = await supabase
      .from("user_habits")
      .insert([{ user_id: userId, habit_id: habit.id, stage: habit.stage, start_date: new Date().toISOString() }])
      .select()
      .single();

    if (!error && data) {
      const newHabit = data as UserHabitRow;
      setCurrentHabit(newHabit);
      setSelectedHabitId(newHabit.habit_id);
    }
  };

  const upsertDailyEntry = async (partial: Partial<DailyEntryRow>) => {
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId || !currentHabit) return null;

    const today = todayISO();
    const payload: Partial<DailyEntryRow> = {
      user_id: userId,
      user_habit_id: currentHabit.id,
      habit_id: currentHabit.habit_id,
      log_date: today,
      credits: partial.credits ?? dailyEntry?.credits ?? 0,
      debits: partial.debits ?? dailyEntry?.debits ?? 0,
      mood: partial.mood ?? dailyEntry?.mood ?? null,
      note: partial.note ?? dailyEntry?.note ?? null,
      verse_id: partial.verse_id ?? dailyEntry?.verse_id ?? null,
      reflected: partial.reflected ?? dailyEntry?.reflected ?? null,
    };

    const { data, error } = await supabase
      .from("daily_entries")
      .upsert(payload, { onConflict: "user_id,log_date,habit_id" })
      .select()
      .maybeSingle();

    if (!error && data) {
      setDailyEntry(data as DailyEntryRow);
      setNote(data.note ?? "");
      setMood(data.mood ?? null);
    }
    return data;
  };

  const updateHabitLog = async (creditsDelta = 0, debitsDelta = 0) => {
    const newCredits = (dailyEntry?.credits ?? 0) + creditsDelta;
    const newDebits = (dailyEntry?.debits ?? 0) + debitsDelta;
    await upsertDailyEntry({ credits: newCredits, debits: newDebits, note: note || undefined });
  };

  const logMood = async (emoji: string) => {
    setMood(emoji);
    await upsertDailyEntry({ mood: emoji, note: note || undefined });
  };

  /* -----------------------
     Verse Reflection Modal & Timer
  ----------------------- */
  const openReflectionModal = async () => {
    setShowModal(true);
    setCanClaim(false);
    setTimerSec(360);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    timerRef.current = window.setInterval(() => {
      setTimerSec((s) => {
        if (s <= 1) {
          if (timerRef.current) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          setCanClaim(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    const { data, error } = await supabase
      .from("verses")
      .select("*")
      .order("RANDOM()")
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      setVerse(data as Verse);
    } else {
      setVerse({ id: "0", text: "Take this moment for inner stillness." });
    }
  };

  const claimReflectionCredits = async () => {
    if (!currentHabit || !canClaim || !verse) return;
    const currentCredits = dailyEntry?.credits ?? 0;
    await upsertDailyEntry({ credits: currentCredits + 6, note: note || undefined, verse_id: verse.id, reflected: true });

    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (userId) {
      await supabase
        .from("verse_logs")
        .upsert({ user_id: userId, verse_id: verse.id, log_date: todayISO(), reflected: true }, { onConflict: "user_id,log_date" });
    }
    setShowModal(false);
    setCanClaim(false);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  /* -----------------------
     Chart Data for Pie Chart with colors
  ----------------------- */
  const pieData = stocks.length === 0
    ? demoPieData
    : {
        labels: stocks.map((s) => s.user_habits?.habits?.name ?? "Habit"),
        datasets: [
          {
            data: stocks.map((s) => s.quantity * s.stock_value),
            backgroundColor: stocks.map((_, idx) => demoStocks[idx % demoStocks.length].color),
            borderWidth: 1,
          },
        ],
      };

  /* -----------------------
     Derived UI values for habit lock and progress
  ----------------------- */
  const daysPassed = currentHabit ? getDaysPassed(currentHabit.start_date) : 0;
  const daysRemaining = Math.max(0, 6 - daysPassed);

  /* -----------------------
     Render JSX
  ----------------------- */
  return (
    <>
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-8">
        {/* Portfolio */}
        <section className="mb-8 bg-white p-6 rounded-xl shadow-lg border max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold mb-4">Your Habit Stock Portfolio</h2>
          {stocks.length === 0 ? (
            <>
              <p className="text-lg text-gray-600 mb-6">
                Example portfolio: Start building habits to see your real emotional stocks!
              </p>
              <Pie data={pieData} options={pieOptions} />
            </>
          ) : (
            <div className="md:flex md:space-x-6">
              <ul className="mb-6 md:mb-0 md:flex-1 max-h-60 overflow-y-auto space-y-1">
                {stocks.map((stock) => (
                  <li
                    key={stock.id}
                    className="flex justify-between py-2 border-b last:border-b-0 text-gray-800 font-semibold"
                  >
                    <span>{stock.user_habits?.habits?.name ?? "Habit"}</span>
                    <span>
                      {stock.quantity} shares × ₹{stock.stock_value} each
                    </span>
                  </li>
                ))}
              </ul>
              <div className="md:flex-1">
                <div className="text-right text-2xl font-bold text-teal-600 mb-4">
                  Total Portfolio Value: ₹{totalValue}
                </div>
                <Pie data={pieData} options={pieOptions} />
              </div>
            </div>
          )}
        </section>

        {/* Current Habit Dashboard */}
        {currentHabit && (
          <section className="mb-8 bg-white p-6 rounded-xl shadow border max-w-4xl mx-auto">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">Your Current Habit</h2>
            <p className="text-slate-800 font-medium">{currentHabit.habits?.name} (Stage {currentHabit.stage})</p>
            <p className="text-sm text-slate-500 mt-1">Started: {new Date(currentHabit.start_date).toLocaleString()}</p>

            <div className="w-full bg-slate-200 h-3 rounded mt-4">
              <div
                className="h-3 bg-emerald-500 rounded"
                style={{ width: `${Math.min(100, (daysPassed / 6) * 100)}%` }}
              />
            </div>
            <p className="text-sm text-emerald-600 mt-2">
              Day {daysPassed + 1} of 6 ({daysRemaining} days left)
            </p>

            <div className="mt-3 text-sm text-slate-700">
              Total Credits:{" "}
              <span className="text-emerald-600 font-semibold">{dailyEntry?.credits ?? 0}</span>, Total Debits:{" "}
              <span className="text-rose-600 font-semibold">{dailyEntry?.debits ?? 0}</span>, Net:{" "}
              <span className="font-bold">{(dailyEntry?.credits ?? 0) - (dailyEntry?.debits ?? 0)}</span>
            </div>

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

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a short note about today..."
              className="w-full mt-4 p-2 border rounded-lg text-sm"
            />
            <div className="mt-2 flex gap-3">
              <button
                onClick={() => updateHabitLog(0, 0)}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg shadow hover:bg-slate-700"
              >
                Save Note
              </button>
              <button
                onClick={openReflectionModal}
                className="px-4 py-2 bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600"
              >
                🌿 Reflect on Verse
              </button>
            </div>
          </section>
        )}

        {/* Stages */}
        <div className="w-full max-w-5xl mx-auto mb-12">
          {[1, 2, 3].map((stage, idx) => {
            const isLocked = stage > 1 || (currentHabit && getDaysPassed(currentHabit.start_date) < 6);
            return (
              <motion.div
                key={stage}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9 }}
                viewport={{ once: true, amount: 0.3 }}
                className={`mb-8 flex ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`w-[85%] p-6 rounded-2xl shadow-lg border relative ${
                    isLocked ? "bg-slate-100 opacity-70" : "bg-white"
                  }`}
                >
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center">
                    Stage {stage} {isLocked && <span className="ml-2 text-slate-500">🔒</span>}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {habits
                      .filter((h) => h.stage === stage)
                      .map((habit) => (
                        <div
                          key={habit.id}
                          onClick={() => {
                            if (!isLocked) lockHabit(habit);
                          }}
                          className={`p-4 rounded-xl border transition ${
                            isLocked ? "cursor-not-allowed opacity-50 bg-slate-100" : "cursor-pointer hover:bg-emerald-50"
                          } ${selectedHabitId === habit.id ? "border-emerald-500 bg-emerald-50" : "border-slate-200 bg-white"}`}
                        >
                          <p className="font-medium text-slate-700">{habit.name}</p>
                          <p className="text-sm text-slate-500 mt-1">{habit.description}</p>
                          {!isLocked && selectedHabitId === habit.id && (
                            <p className="mt-2 text-xs text-emerald-600">✔ Selected</p>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mood */}
        <section className="bg-white p-6 rounded-xl shadow border max-w-4xl mx-auto text-center">
          <h2 className="text-xl font-semibold mb-4">How are you feeling today?</h2>
          <div className="flex justify-center gap-4">
            {["😃", "🙂", "😐", "😔", "😭"].map((m) => (
              <button
                key={m}
                className={`text-3xl hover:scale-110 transition ${mood === m ? "ring-2 ring-emerald-500 rounded-lg" : ""}`}
                onClick={() => logMood(m)}
              >
                {m}
              </button>
            ))}
          </div>
          {mood && <p className="mt-3 text-emerald-600">Mood logged: {mood}</p>}
        </section>
      </main>

      {/* Verse Reflection Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
          <div className="bg-white max-w-lg w-full rounded-lg p-6 overflow-y-auto max-h-[80vh]">
            <h3 className="text-xl font-semibold mb-4">Reflection Verse</h3>
            <div className="prose mb-6 text-gray-700">
              <p className="italic text-sm text-gray-500 mb-2">Verse</p>
              <div>{verse?.text || "Loading..."}</div>
            </div>
            <p className="mb-2 text-sm text-gray-500">
              Time remaining: {Math.floor(timerSec / 60)}:{String(timerSec % 60).padStart(2, "0")}
            </p>
            <div className="flex justify-end mt-4">
              <button
                onClick={() => {
                  setShowModal(false);
                  if (timerRef.current) {
                    window.clearInterval(timerRef.current);
                    timerRef.current = null;
                  }
                }}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 mr-3"
              >
                Close
              </button>
              <button
                disabled={!canClaim}
                onClick={claimReflectionCredits}
                className={`px-4 py-2 rounded-lg text-white ${
                  canClaim ? "bg-emerald-600 hover:bg-emerald-700" : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                {canClaim ? "Claim +6 Credits" : "Read for 6 minutes to unlock"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

