// app/dashboard/page.tsx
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

/* ===========================
   CONFIG
   =========================== */
// Primary constant(s) — change these for quick testing
export const WINDOW_DAYS = 6; // how many days a habit stays locked / how many completed habits unlock next stage / digest window
export const REFLECTION_MINUTES = 6; // minutes for the reflection timer
export const STOCK_QUANTITY = 108; // fixed awarded quantity

/* ===========================
   Types
   =========================== */

type Habit = {
  id: string;
  name: string;
  description?: string | null;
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
  habits?: Habit; // joined alias when selecting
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
  user_habits?: { habits?: { name?: string } };
};

type Verse = {
  id: string;
  text: string;
  meaning?: string | null;
  original_verse?: string | null;
  source?: string | null;
};

/* ===========================
   Default / Demo Pie (Mind / Body / Soul)
   =========================== */
const defaultPie = [
  { label: "Mind", value: 33, color: "#4facfe" }, // blue
  { label: "Body", value: 33, color: "#43e97b" }, // green
  { label: "Soul", value: 34, color: "#fa709a" }, // pink
];

const pieOptions: ChartOptions<"pie"> = {
  responsive: true,
  plugins: { legend: { position: "bottom" } },
};

/* ===========================
   Component
   =========================== */
export default function DashboardPage() {
  // domain data
  const [habits, setHabits] = useState<Habit[]>([]);
  const [currentHabit, setCurrentHabit] = useState<UserHabitRow | null>(null);
  const [dailyEntry, setDailyEntry] = useState<DailyEntryRow | null>(null);

  // stocks
  const [stocks, setStocks] = useState<UserStockWithJoin[]>([]);
  const [totalValue, setTotalValue] = useState<number>(0);

  // UI
  const [note, setNote] = useState("");
  const [mood, setMood] = useState<string | null>(null);
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

  // reflection modal
  const [showModal, setShowModal] = useState(false);
  const [verse, setVerse] = useState<Verse | null>(null);
  const [timerSec, setTimerSec] = useState<number>(REFLECTION_MINUTES * 60);
  const [canClaim, setCanClaim] = useState(false);
  const timerRef = useRef<number | null>(null);

  // stage completion info (1 and 2)
  const [completedStage1, setCompletedStage1] = useState(false);
  const [completedStage2, setCompletedStage2] = useState(false);

  // utility helpers
  const todayISO = () => new Date().toISOString().split("T")[0];
  const daysBetween = (start: string) =>
    Math.floor((Date.now() - new Date(start).getTime()) / (1000 * 60 * 60 * 24));

  /* -------------------------
     Fetch initial data
     ------------------------- */

  useEffect(() => {
    fetchHabits();
    fetchStocks();
    fetchUserHabitsAndCurrent();
    checkStageCompletion();
  }, []);

  // fetch public habit templates
  const fetchHabits = async () => {
    const res = await supabase.from<Habit>("habits").select("*").order("stage", { ascending: true });
    if (!res.error && res.data) setHabits(res.data);
  };

  // fetch portfolio stocks (with join)
  const fetchStocks = async () => {
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId) {
      setStocks([]);
      setTotalValue(0);
      return;
    }

    const { data, error } = await supabase
      .from<UserStockRow, UserStockWithJoin>("user_stocks")
      .select("id, quantity, stock_value, awarded_at, user_habits(user_id, habits(name))")
      .eq("user_id", userId);

    if (!error && data) {
      setStocks(data);
      setTotalValue(data.reduce((acc, s) => acc + s.quantity * s.stock_value, 0));
    } else {
      setStocks([]);
      setTotalValue(0);
    }
  };

  // fetch user's user_habits and set current
  const fetchUserHabitsAndCurrent = async () => {
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId) return;

    const { data, error } = await supabase
      .from<UserHabitRow>("user_habits")
      .select("*, habits(name, description, stage)")
      .eq("user_id", userId)
      .order("start_date", { ascending: false });

    if (!error && data) {
      // find active one (is_active not false)
      const active = data.find((uh) => uh.is_active !== false) ?? data[0] ?? null;
      if (active) {
        setCurrentHabit(active);
        setSelectedHabitId(active.habit_id);
      } else {
        setCurrentHabit(null);
        setSelectedHabitId(null);
      }
    }
  };

  // fetch today's daily_entry for current habit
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
        .from<DailyEntryRow>("daily_entries")
        .select("*")
        .eq("user_habit_id", currentHabit.id)
        .eq("log_date", today)
        .maybeSingle();

      if (!error && data) {
        setDailyEntry(data);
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

  /* -------------------------
     Stage completion check
     ------------------------- */
  const checkStageCompletion = async () => {
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId) return;

    const check = async (stage: number) => {
      const { data } = await supabase
        .from("user_habits")
        .select("id")
        .eq("user_id", userId)
        .eq("stage", stage)
        .eq("is_active", false);
      return (data?.length ?? 0) >= WINDOW_DAYS;
    };

    const s1 = await check(1);
    const s2 = await check(2);
    setCompletedStage1(s1);
    setCompletedStage2(s2);
  };

  /* -------------------------
     Lock / Select habit
     ------------------------- */
  const lockHabit = async (habit: Habit) => {
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId) return;

    // If current habit exists and not finished -> prevent
    if (currentHabit) {
      const passed = daysBetween(currentHabit.start_date);
      if (passed < WINDOW_DAYS) {
        alert(`⏳ Finish your current habit first (${WINDOW_DAYS - passed} days left).`);
        return;
      }
    }

    // insert a new user_habits row and mark as active
    const { data, error } = await supabase
      .from<UserHabitRow>("user_habits")
      .insert([{ user_id: userId, habit_id: habit.id, stage: habit.stage, start_date: new Date().toISOString(), is_active: true }])
      .select()
      .single();

    if (!error && data) {
      setCurrentHabit(data);
      setSelectedHabitId(data.habit_id);
      // clear today's entry (effect will fetch)
      setDailyEntry(null);
    } else {
      console.error("Lock habit failed:", error);
    }
  };

  /* -------------------------
     Upsert daily entry (credits/debits/note/mood)
     ------------------------- */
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
      .from<DailyEntryRow>("daily_entries")
      .upsert(payload, { onConflict: "user_id,log_date,habit_id" })
      .select()
      .maybeSingle();

    if (!error && data) {
      setDailyEntry(data);
      setNote(data.note ?? "");
      setMood(data.mood ?? null);

      // after updating entry, attempt finalize/award if habit complete
      attemptFinalizeAndAward(currentHabit);
    } else if (error) {
      console.error("upsertDailyEntry error:", error);
    }

    return null;
  };

  const updateHabitLog = async (creditsDelta = 0, debitsDelta = 0) => {
    const newCredits = (dailyEntry?.credits ?? 0) + creditsDelta;
    const newDebits = (dailyEntry?.debits ?? 0) + debitsDelta;
    await upsertDailyEntry({ credits: newCredits, debits: newDebits, note: note || undefined });
  };

  /* -------------------------
     Mood logging
     ------------------------- */
  const logMood = async (emoji: string) => {
    setMood(emoji);
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId) return;

    await supabase.from("mood_checkins").insert([{ user_id: userId, mood: emoji, note: note || null }]);
    await upsertDailyEntry({ mood: emoji, note: note || undefined });
  };

  /* -------------------------
     Notes + trigger digest email
     ------------------------- */
  const saveNoteAndSendDigest = async () => {
    if (!note.trim() || !currentHabit) {
      alert("Write a note first.");
      return;
    }
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId) return;

    // insert into habit_logs
    const { error } = await supabase
      .from("habit_logs")
      .insert([{ user_id: userId, user_habit_id: currentHabit.id, log_date: todayISO(), note }]);

    if (error) {
      console.error("Saving note failed:", error);
      alert("Could not save note.");
      return;
    }

    // upsert into daily_entries (so today's net shows)
    await upsertDailyEntry({ note });

    // call server API to send digest (server must use SendGrid)
    try {
      await fetch("/api/send-digest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ windowDays: WINDOW_DAYS }),
      });
    } catch (err) {
      console.error("Error calling send-digest API:", err);
    }

    setNote("");
    // refresh stocks & notes
    await fetchStocks();
  };

  /* -------------------------
     Reflection modal & timer
     ------------------------- */
  const openReflectionModal = async () => {
    if (!currentHabit) {
      alert("Select a habit first.");
      return;
    }
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (!userId) return;

    // prevent duplicate reflection same day
    const { data: already } = await supabase
      .from("verse_logs")
      .select("id")
      .eq("user_id", userId)
      .eq("log_date", todayISO())
      .maybeSingle();

    if (already) {
      alert("You've already claimed reflection today.");
      return;
    }

    // fetch a random verse
    const { data: vdata } = await supabase.from<Verse>("verses").select("*").order("RANDOM()").limit(1).maybeSingle();
    if (vdata) setVerse(vdata);
    else setVerse({ id: "0", text: "Sit quietly and breathe." });

    // start timer
    setTimerSec(REFLECTION_MINUTES * 60);
    setCanClaim(false);
    setShowModal(true);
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
  };

  const claimReflectionCredits = async () => {
    if (!currentHabit || !canClaim) return;

    // award +6 credits in today's daily entry
    const currentCredits = dailyEntry?.credits ?? 0;
    await upsertDailyEntry({ credits: currentCredits + REFLECTION_MINUTES /* or use fixed 6 if you prefer */ , note: note || undefined, verse_id: verse?.id ?? undefined, reflected: true });

    // log verse_logs (for preventing multiple claims)
    const userResp = await supabase.auth.getUser();
    const userId = userResp.data?.user?.id;
    if (userId) {
      await supabase.from("verse_logs").insert([{ user_id: userId, verse_id: verse?.id ?? null, log_date: todayISO(), reflected: true }]);
    }

    setShowModal(false);
    setCanClaim(false);
    setVerse(null);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    // refresh stocks after awarding check
    await fetchStocks();
  };

  /* -------------------------
     Finalize habit and award stocks (idempotent)
     ------------------------- */
  const attemptFinalizeAndAward = async (uh: UserHabitRow | null) => {
    if (!uh) return;
    const passed = daysBetween(uh.start_date);
    if (passed < WINDOW_DAYS) return;

    // check if already awarded (user_stocks with user_habit_id)
    const { data: existing } = await supabase
      .from<UserStockRow>("user_stocks")
      .select("id")
      .eq("user_habit_id", uh.id)
      .limit(1);

    if (existing && existing.length > 0) {
      // already awarded
      // also mark habit inactive if needed
      if (uh.is_active) {
        await supabase.from("user_habits").update({ is_active: false, end_date: new Date().toISOString() }).eq("id", uh.id);
        setCurrentHabit(null);
      }
      return;
    }

    // compute net across all daily_entries for this user_habit
    const { data: logs } = await supabase
      .from<DailyEntryRow>("daily_entries")
      .select("credits, debits")
      .eq("user_habit_id", uh.id);

    const totals = (logs ?? []).reduce(
      (acc, r) => {
        acc.credits += r.credits ?? 0;
        acc.debits += r.debits ?? 0;
        return acc;
      },
      { credits: 0, debits: 0 }
    );
    const net = totals.credits - totals.debits;

    // mark habit inactive
    await supabase.from("user_habits").update({ is_active: false, end_date: new Date().toISOString() }).eq("id", uh.id);

    if (net > 0) {
      // award stock
      const { error } = await supabase.from("user_stocks").insert([{
        user_id: uh.user_id,
        user_habit_id: uh.id,
        quantity: STOCK_QUANTITY,
        stock_value: net,
        awarded_at: new Date().toISOString(),
      }]);
      if (error) console.error("Award stock error:", error);
    }

    // refresh stocks and stages
    await fetchStocks();
    await checkStageCompletion();
  };

  /* -------------------------
     Pie Data (default vs dynamic)
     ------------------------- */
  const pieData =
    stocks.length === 0
      ? {
          labels: defaultPie.map((d) => d.label),
          datasets: [
            {
              data: defaultPie.map((d) => d.value),
              backgroundColor: defaultPie.map((d) => d.color),
              borderWidth: 1,
            },
          ],
        }
      : {
          labels: stocks.map((s) => s.user_habits?.habits?.name ?? "Habit"),
          datasets: [
            {
              data: stocks.map((s) => s.quantity * s.stock_value),
              backgroundColor: stocks.map((_, i) => {
                // reuse default colors cycle
                const colors = ["#4facfe", "#43e97b", "#fa709a", "#f59e0b", "#a78bfa", "#f472b6"];
                return colors[i % colors.length];
              }),
              borderWidth: 1,
            },
          ],
        };

  /* -------------------------
     Derived values
     ------------------------- */
  const daysPassed = currentHabit ? daysBetween(currentHabit.start_date) : 0;
  const daysRemaining = Math.max(0, WINDOW_DAYS - daysPassed);

  /* -------------------------
     Render JSX
     ------------------------- */
  return (
    <>
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-8">
        {/* Portfolio Section */}
        <section className="mb-8 bg-white p-6 rounded-xl shadow-lg border max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold mb-4">Your Habit Stock Portfolio</h2>

          <div className="md:flex md:space-x-6">
            <div className="md:flex-1 mb-6 md:mb-0">
              <Pie data={pieData} options={pieOptions} />
            </div>

            <div className="md:flex-1">
              <div className="text-right text-2xl font-bold text-teal-600 mb-4">Total Portfolio Value: ₹{totalValue}</div>
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {stocks.length === 0 ? (
                  <li className="text-sm text-gray-500">Start completing habits to build your portfolio.</li>
                ) : (
                  stocks.map((stock) => (
                    <li key={stock.id} className="flex justify-between py-2 border-b last:border-b-0">
                      <span className="font-semibold">{stock.user_habits?.habits?.name ?? "Habit"}</span>
                      <span>{stock.quantity} × ₹{stock.stock_value}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* Current Habit Section (below pie) */}
        {currentHabit && (
          <section className="mb-8 bg-white p-6 rounded-xl shadow border max-w-4xl mx-auto">
            <h2 className="text-lg font-semibold text-slate-700 mb-2">Your Current Habit</h2>
            <p className="text-slate-800 font-medium">{currentHabit.habits?.name} (Stage {currentHabit.stage})</p>
            <p className="text-sm text-slate-500 mt-1">Started: {new Date(currentHabit.start_date).toLocaleString()}</p>

            <div className="w-full bg-slate-200 h-3 rounded mt-4">
              <div className="h-3 bg-emerald-500 rounded" style={{ width: `${Math.min(100, (daysPassed / WINDOW_DAYS) * 100)}%` }} />
            </div>
            <p className="text-sm text-emerald-600 mt-2">Day {daysPassed + 1} of {WINDOW_DAYS} ({daysRemaining} days left)</p>

            <div className="mt-3 text-sm text-slate-700">
              Total Credits: <span className="text-emerald-600 font-semibold">{dailyEntry?.credits ?? 0}</span>, Total Debits:{" "}
              <span className="text-rose-600 font-semibold">{dailyEntry?.debits ?? 0}</span>, Net:{" "}
              <span className="font-bold">{(dailyEntry?.credits ?? 0) - (dailyEntry?.debits ?? 0)}</span>
            </div>

            <div className="flex items-center gap-4 mt-4">
              <button onClick={() => updateHabitLog(1, 0)} className="px-3 py-2 bg-emerald-500 text-white rounded-lg shadow hover:bg-emerald-600">+ Credit</button>
              <button onClick={() => updateHabitLog(0, 1)} className="px-3 py-2 bg-rose-500 text-white rounded-lg shadow hover:bg-rose-600">- Debit</button>
            </div>

            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a short note about today..." className="w-full mt-4 p-2 border rounded-lg text-sm" />

            <div className="mt-2 flex gap-3">
              <button onClick={saveNoteAndSendDigest} className="px-4 py-2 bg-slate-600 text-white rounded-lg shadow hover:bg-slate-700">Save Note & Send Digest</button>
              <button onClick={openReflectionModal} className="px-4 py-2 bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600">🌿 Reflect on Verse</button>
            </div>
          </section>
        )}

        {/* Stage Flow */}
        <div className="w-full max-w-5xl mx-auto mb-12">
          {[1, 2, 3].map((stage, idx) => {
            const locked =
              (stage === 2 && !completedStage1) ||
              (stage === 3 && !completedStage2);
            return (
              <motion.div
                key={stage}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9 }}
                viewport={{ once: true, amount: 0.3 }}
                className={`mb-8 flex ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}
              >
                <div className={`w-[85%] p-6 rounded-2xl shadow-lg border relative ${locked ? "bg-slate-100 opacity-70" : "bg-white"}`}>
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center">
                    Stage {stage} {locked && <span className="ml-2 text-slate-500">🔒</span>}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {habits.filter(h => h.stage === stage).map((habit) => (
                      <div
                        key={habit.id}
                        onClick={() => { if (!locked) lockHabit(habit); }}
                        className={`p-4 rounded-xl border transition ${locked ? "cursor-not-allowed opacity-50 bg-slate-100" : "cursor-pointer hover:bg-emerald-50"} ${selectedHabitId === habit.id ? "border-emerald-500 bg-emerald-50" : "border-slate-200 bg-white"}`}
                      >
                        <p className="font-medium text-slate-700">{habit.name}</p>
                        <p className="text-sm text-slate-500 mt-1">{habit.description}</p>
                        {!locked && selectedHabitId === habit.id && <p className="mt-2 text-xs text-emerald-600">✔ Selected</p>}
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
              <button key={m} className={`text-3xl hover:scale-110 transition ${mood === m ? "ring-2 ring-emerald-500 rounded-lg" : ""}`} onClick={() => logMood(m)}>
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
            <p className="italic text-sm text-gray-500 mb-2">Read mindfully</p>
            <div className="prose mb-6 text-gray-700">{verse?.original_verse ? <div dangerouslySetInnerHTML={{ __html: verse.original_verse }} /> : <div>{verse?.text}</div>}</div>
            <p className="mb-2 text-sm text-gray-500">Time remaining: {Math.floor(timerSec / 60)}:{String(timerSec % 60).padStart(2, "0")}</p>
            <div className="flex justify-end mt-4">
              <button onClick={() => { setShowModal(false); if (timerRef.current) { window.clearInterval(timerRef.current); timerRef.current = null; } }} className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 mr-3">Close</button>
              <button disabled={!canClaim} onClick={claimReflectionCredits} className={`px-4 py-2 rounded-lg text-white ${canClaim ? "bg-emerald-600 hover:bg-emerald-700" : "bg-gray-400 cursor-not-allowed"}`}>
                {canClaim ? `Claim +${REFLECTION_MINUTES} credits` : `Read for ${REFLECTION_MINUTES} minutes to unlock`}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
