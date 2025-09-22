"use client";

import { useEffect, useState } from "react";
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

type Verse = {
  id: string;
  text: string;
  original_verse: string;
  meaning: string;
  source?: string;
};

type SupabaseStockRow = {
  id: string;
  habit_id: string;
  quantity: number;
  stock_value: number;
  awarded_at: string;
  habit?: { name?: string };
};


type UserStock = {
  id: string;
  habit_id: string;
  habit_name: string;
  quantity: number;
  stock_value: number;
  awarded_at: string;
};

// -- Demo stocks for new users --
const demoStocks: UserStock[] = [
  { id: "1", habit_id: "1", habit_name: "Meditation", quantity: 18, stock_value: 0, awarded_at: "" },
  { id: "2", habit_id: "2", habit_name: "Journaling", quantity: 18, stock_value: 0, awarded_at: "" },
  { id: "3", habit_id: "3", habit_name: "Reading", quantity: 18, stock_value: 0, awarded_at: "" },
  { id: "4", habit_id: "4", habit_name: "Exercise", quantity: 18, stock_value: 0, awarded_at: "" },
  { id: "5", habit_id: "5", habit_name: "Mindful Eating", quantity: 18, stock_value: 0, awarded_at: "" },
  { id: "6", habit_id: "6", habit_name: "Early Sleep", quantity: 18, stock_value: 0, awarded_at: "" },
];

const demoPieData = {
  labels: demoStocks.map((s) => s.habit_name),
  datasets: [
    {
      data: demoStocks.map((s) => s.quantity),
      backgroundColor: [
        "#34D399", "#60A5FA", "#FBBF24", "#F87171", "#A78BFA", "#F472B6"
      ],
      borderWidth: 1,
    },
  ],
};

const pieOptions: ChartOptions<"pie"> = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
    },
  };

 
export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [selectedHabitId, setSelectedHabitId] = useState<number | null>(null);
  const [mood, setMood] = useState<string | null>(null);
  const [currentHabit, setCurrentHabit] = useState<UserHabit | null>(null);
  const [habitLog, setHabitLog] = useState<HabitLog | null>(null);
  const [note, setNote] = useState("");

  const [stocks, setStocks] = useState<UserStock[]>([]);
  const [totalValue, setTotalValue] = useState(0);


  const pieData = stocks.length === 0
  ? demoPieData
  : {
      labels: stocks.map((s) => s.habit_name),
      datasets: [
        {
          data: stocks.map((s) => s.quantity * s.stock_value),
          backgroundColor: [
            "#34D399",
            "#60A5FA",
            "#FBBF24",
            "#F87171",
            "#A78BFA",
            "#F472B6",
            "#22D3EE",
            "#EAA6A6",
            "#9CA3AF",
            "#6B7280",
          ],
          borderWidth: 1,
        },
      ],
    };

  
  // Verse reflection states
  const [showModal, setShowModal] = useState(false);
  const [verse, setVerse] = useState<Verse | null>(null);
  const [canClaim, setCanClaim] = useState(false);

  // Portfolio fetch - simplified, no default insert
  useEffect(() => {
    const fetchPortfolio = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;
      if (!user) return;
      const { data, error } = await supabase
        .from("user_stocks")
        .select(`
          id, habit_id, quantity, stock_value, awarded_at,
          habit: habits(name)
        `)
        .eq("user_id", user.id);

      if (!error && data && data.length > 0) {
        const stocksWithHabitName: UserStock[] = (data as SupabaseStockRow[]).map((item) => ({
        id: item.id,
        habit_id: item.habit_id,
        quantity: item.quantity,
        stock_value: item.stock_value,
        awarded_at: item.awarded_at,
        habit_name: item.habit?.name || "Habit",
        }));
        setStocks(stocksWithHabitName);
        const total = stocksWithHabitName.reduce(
          (acc, s) => acc + s.quantity * s.stock_value,
          0
        );
        setTotalValue(total);
      } else {
        setStocks([]); // no stocks yet, show demo
        setTotalValue(0);
      }
    };
    fetchPortfolio();
  }, []);

  // Fetch all habits, current habit, log, mood, etc. pre-existing logic unchanged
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

  const logMood = async (emoji: string) => {
    setMood(emoji);
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;
    const { error } = await supabase.from("mood_checkins").insert([{ user_id: user.id, mood: emoji }]);
    if (error) console.error("Mood insert failed", error.message);
  };

  const lockHabit = async (habit: Habit) => {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;
    if (currentHabit) {
      const daysPassed = Math.floor(
        (Date.now() - new Date(currentHabit.start_date).getTime()) /
          (1000 * 60 * 60 * 24)
      );
      const daysRemaining = Math.max(0, 6 - daysPassed);
      if (daysRemaining > 0) {
        alert(`⏳ You must finish your current habit (${daysRemaining} days left) before selecting another.`);
        return;
      }
    }
    const { data, error } = await supabase
      .from("user_habits")
      .insert([{ user_id: user.id, habit_id: habit.id, stage: habit.stage, start_date: new Date().toISOString() }])
      .select()
      .single();
    if (error) {
      console.error("Lock habit failed", error.message);
    } else {
      setSelectedHabitId(habit.id);
      setCurrentHabit(data as UserHabit);
    }
  };

  const updateHabitLog = async (creditsDelta = 0, debitsDelta = 0) => {
    if (!currentHabit) return;
    const today = new Date().toISOString().split("T")[0];
    const newCredits = (habitLog?.credits || 0) + creditsDelta;
    const newDebits = (habitLog?.debits || 0) + debitsDelta;
    const { data, error } = await supabase
      .from("habit_logs")
      .upsert({ user_habit_id: currentHabit.id, log_date: today, credits: newCredits, debits: newDebits, note }, { onConflict: "user_habit_id,log_date" })
      .select()
      .single();
    if (error) {
      console.error("Error updating log:", error.message);
    }
    if (data) {
      setHabitLog(data as HabitLog);
      if (creditsDelta === 0 && debitsDelta === 0 && note.trim()) {
        alert("Note saved successfully ✅");
        setNote("");
      }
    }
  };

  const fetchDailyVerse = async () => {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;
    const today = new Date().toISOString().split("T")[0];
    const { data: verseLogData, error: logError } = await supabase
      .from("verse_logs")
      .select("verse_id")
      .eq("user_id", user.id)
      .eq("log_date", today)
      .single();
    if (logError || !verseLogData) {
      const { data: recentVerseData, error: verseError } = await supabase
        .from("verses")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1)
        .single();
      if (verseError || !recentVerseData) return;
      await supabase.from("verse_logs").insert({ user_id: user.id, verse_id: recentVerseData.id, log_date: today, reflected: false });
      setVerse(recentVerseData);
    } else {
      const { data: verseData, error: verseDataError } = await supabase
        .from("verses")
        .select("*")
        .eq("id", verseLogData.verse_id)
        .single();
      if (!verseDataError && verseData) {
        setVerse(verseData);
      }
    }
  };

  const openReflectionModal = () => {
    setShowModal(true);
    setCanClaim(false);
    setTimeout(() => setCanClaim(true), 6 * 60 * 1000);
  };

  const claimReflectionCredits = async () => {
    if (!verse || !currentHabit) return;
    await updateHabitLog(6, 0);
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;
    await supabase
      .from("verse_logs")
      .update({ reflected: true })
      .eq("user_id", user.id)
      .eq("verse_id", verse.id)
      .eq("log_date", new Date().toISOString().split("T")[0]);
    alert("+6 reflection credits added!");
    setShowModal(false);
  };

  useEffect(() => { fetchDailyVerse(); }, []);

  const daysPassed = currentHabit
    ? Math.floor((Date.now() - new Date(currentHabit.start_date).getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  const daysRemaining = Math.max(0, 6 - daysPassed);

  return (
    <>
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-8">
        {/* Portfolio Section */}
        <section className="mb-8 bg-white p-6 rounded-xl shadow-lg border max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold mb-4">Your Habit Stock Portfolio</h2>
          {stocks.length === 0 ? (
            <>
              <p className="text-lg text-gray-600 mb-6">Example portfolio: Start building habits to see your real emotional stocks!</p>
              <Pie data={pieData} options={pieOptions} />

            </>
          ) : (
            <div className="md:flex md:space-x-6">
              <ul className="mb-6 md:mb-0 md:flex-1 max-h-60 overflow-y-auto space-y-1">
                {stocks.map((stock) => (
                  <li key={stock.id} className="flex justify-between py-2 border-b last:border-b-0 text-gray-800 font-semibold">
                    <span>{stock.habit_name}</span>
                    <span>{stock.quantity} shares × ₹{stock.stock_value} each</span>
                  </li>
                ))}
              </ul>
              <div className="md:flex-1">
                <div className="text-right text-2xl font-bold text-teal-600 mb-4">Total Portfolio Value: ₹{totalValue}</div>
                <Pie data={pieData} options={pieOptions} />

              </div>
            </div>
          )}
        </section>

        {/* Current Habit Section */}
        {currentHabit && (
          <section className="mb-8 bg-white p-6 rounded-xl shadow border">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">Your Current Habit</h2>
            <p className="text-slate-800 font-medium">{currentHabit.habits.name} (Stage {currentHabit.habits.stage})</p>
            <p className="text-sm text-slate-500 mt-1">Started: {new Date(currentHabit.start_date).toLocaleString()}</p>
            <div className="w-full bg-slate-200 h-3 rounded mt-4">
              <div className="h-3 bg-emerald-500 rounded" style={{ width: `${(daysPassed / 6) * 100}%` }} />
            </div>
            <p className="text-sm text-emerald-600 mt-2">Day {daysPassed + 1} of 6 ({daysRemaining} days left)</p>
            {habitLog && (
              <p className="mt-3 text-sm text-slate-700">
                Total Credits:{" "}
                <span className="text-emerald-600 font-semibold">{habitLog.credits}</span>, Total Debits:{" "}
                <span className="text-rose-600 font-semibold">{habitLog.debits}</span>, Net:{" "}
                <span className="font-bold">{habitLog.credits - habitLog.debits}</span>
              </p>
            )}
            <div className="flex items-center gap-4 mt-4">
              <button onClick={() => updateHabitLog(1, 0)} className="px-3 py-2 bg-emerald-500 text-white rounded-lg shadow hover:bg-emerald-600">
                + Credit
              </button>
              <button onClick={() => updateHabitLog(0, 1)} className="px-3 py-2 bg-rose-500 text-white rounded-lg shadow hover:bg-rose-600">
                - Debit
              </button>
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add a short note about today..."
              className="w-full mt-4 p-2 border rounded-lg text-sm"
            />
            <button onClick={() => updateHabitLog(0, 0)} className="mt-2 px-4 py-2 bg-slate-600 text-white rounded-lg shadow hover:bg-slate-700">
              Save Note
            </button>
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-600 mb-2">Reflect on today’s verse for at least 6 minutes to earn bonus credits</p>
              <button onClick={openReflectionModal} className="px-4 py-2 bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600">
                🌿 Reflect on Verse
              </button>
            </div>
          </section>
        )}

        <section className="mb-12 bg-white p-6 rounded-xl shadow border text-center">
          <h2 className="text-xl font-semibold mb-4 text-slate-700">How are you feeling today?</h2>
          <div className="flex justify-center gap-4">
            {["😃", "🙂", "😐", "😔", "😭"].map((m, i) => (
              <button
                key={i}
                className={`text-3xl hover:scale-110 transition ${mood === m ? "ring-2 ring-emerald-500 rounded-lg" : ""}`}
                onClick={() => logMood(m)}
              >
                {m}
              </button>
            ))}
          </div>
          {mood && <p className="mt-3 text-emerald-600">Mood logged: {mood}</p>}
        </section>

        {/* Stages Flow */}
        <div className="relative w-full max-w-5xl mx-auto">
          {[1, 2, 3].map((stage, idx) => {
            const isLocked = stage > 1;
            return (
              <motion.div
                key={stage}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9 }}
                viewport={{ once: true, amount: 0.3 }}
                className={`mb-20 flex ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`w-[85%] p-6 rounded-2xl shadow-lg border relative ${isLocked ? "bg-slate-100 opacity-60" : "bg-white"}`}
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
                            if (!isLocked && (!selectedHabitId || habit.id === selectedHabitId)) {
                              lockHabit(habit);
                            }
                          }}
                          className={`p-4 rounded-xl border transition ${isLocked || (selectedHabitId && habit.id !== selectedHabitId) ? "cursor-not-allowed opacity-50 bg-slate-100" : "cursor-pointer hover:bg-emerald-50"} ${
                            habit.id === selectedHabitId ? "border-emerald-500 bg-emerald-50" : "border-slate-200 bg-white"
                          }`}
                        >
                          <p className="font-medium text-slate-700">{habit.name}</p>
                          <p className="text-sm text-slate-500 mt-1">{habit.description}</p>
                          {!isLocked && habit.id === selectedHabitId && <p className="mt-2 text-xs text-emerald-600">✔ Selected</p>}
                        </div>
                      ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full flex flex-col justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="w-3 h-3 rounded-full bg-emerald-300 opacity-70"></div>
            ))}
          </div>
        </div>
      </main>

      {/* Verse Reflection Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
          <div className="bg-white max-w-lg w-full rounded-lg p-6 overflow-y-auto max-h-[80vh]">
            <h3 className="text-xl font-semibold mb-4">Reflection Verse</h3>
            <p className="italic text-sm text-gray-500 mb-2">Original Verse</p>
            <div
              className="prose mb-6 text-gray-700"
              dangerouslySetInnerHTML={{
                __html: verse?.original_verse || "<p>Loading...</p>",
              }}
            />
            <p className="italic text-sm text-gray-500 mb-2">English Transliteration</p>
            <div
              className="prose mb-6 text-gray-700"
              dangerouslySetInnerHTML={{
                __html: verse?.text || "<p>Loading...</p>",
              }}
            />
            <p className="italic text-sm text-gray-500 mb-2">Meaning</p>
            <div
              className="prose mb-6 text-gray-700"
              dangerouslySetInnerHTML={{
                __html: verse?.meaning || "<p>Loading...</p>",
              }}
            />
            {verse?.source && (
              <p className="text-right text-sm italic text-gray-500 mb-6">
                — {verse.source}
              </p>
            )}
            <button
              disabled={!canClaim}
              onClick={claimReflectionCredits}
              className={`px-6 py-3 rounded-lg text-white ${
                canClaim ? "bg-emerald-600 hover:bg-emerald-700" : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {canClaim ? "Claim Credits" : "Read for 6 minutes to unlock"}
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="ml-4 px-4 py-3 rounded-lg bg-gray-200 hover:bg-gray-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
