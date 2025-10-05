"use client";

import React from "react";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { motion } from "framer-motion";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, ChartOptions } from "chart.js";
import { Pie } from "react-chartjs-2";
import type { Database } from "@/types/supabase";

ChartJS.register(ArcElement, Tooltip, Legend);

// ========================
// Types from Supabase schema
// ========================
type Habit = Database["public"]["Tables"]["habits"]["Row"];
type UserHabitRow = Database["public"]["Tables"]["user_habits"]["Row"];
type DailyEntryRow = Database["public"]["Tables"]["daily_entries"]["Row"];
type DailyEntryInsert = Database["public"]["Tables"]["daily_entries"]["Insert"];
type Verse = Database["public"]["Tables"]["verses"]["Row"];
type UserStockRow = Database["public"]["Tables"]["user_stocks"]["Row"];

// Join for stocks (we'll shape this safely)
type UserStockWithJoin = UserStockRow & {
  user_habits?: {
    id?: string;
    user_id?: string;
    habit_id?: string;
    stage?: number;
    start_date?: string;
    end_date?: string | null;
    is_active?: boolean | null;
    shares_allocated?: number | null;
    created_at?: string | null;
    habits?: {
      name?: string | null;
    }[] | null;
  }[] | null;
};

type UserHabitWithHabit = UserHabitRow & {
  habits?: Habit | null;
};

// ========================
// Demo Stocks
// ========================
const demoStocks = [
  { id: "1", habit_name: "Meditation", quantity: 18, color: "#3B82F6" },
  { id: "2", habit_name: "Journaling", quantity: 18, color: "#F59E0B" },
  { id: "3", habit_name: "Reading", quantity: 18, color: "#10B981" },
];
const demoPieData = {
  labels: demoStocks.map((s) => s.habit_name),
  datasets: [{ data: demoStocks.map((s) => s.quantity), backgroundColor: demoStocks.map((s) => s.color) }],
};
const pieOptions: ChartOptions<"pie"> = { responsive: true, plugins: { legend: { position: "bottom" } } };

// ================
// Helpers
// ================
const todayISO = () => new Date().toISOString().split("T")[0];
const dateDiffDays = (start: string, end: string) =>
  Math.floor((new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24));

// Type guard to detect entry_time on fetched rows (some generated types may be stale)
//function hasEntryTime(e: DailyEntryRow | Record<string, unknown>): e is DailyEntryRow & { entry_time: string } {
//  return Object.prototype.hasOwnProperty.call(e, "entry_time") && typeof (e as any).entry_time === "string";
//}

function hasEntryTime(
  e: DailyEntryRow | Record<string, unknown>
): e is DailyEntryRow & { entry_time: string } {
  return (
    "entry_time" in e &&
    typeof (e as Record<string, unknown>)["entry_time"] === "string"
  );
}


// Safe getters for unknown/raw objects returned by supabase .select with nested joins
function getString(v: unknown): string | null {
  return typeof v === "string" ? v : null;
}
function getNumber(v: unknown): number | null {
  return typeof v === "number" ? v : null;
}

// ========================
// Main Component
// ========================
export default function DashboardPage() {
  // Core app state
  const [habits, setHabits] = useState<Habit[]>([]);
  const [userHabits, setUserHabits] = useState<UserHabitWithHabit[]>([]);
  const [currentHabit, setCurrentHabit] = useState<UserHabitWithHabit | null>(null);

  // dailyEntries is the list of entries (notes, credit/debit events, reflections) for the user
  const [dailyEntries, setDailyEntries] = useState<DailyEntryRow[]>([]);
  const [, setDailyEntry] = useState<DailyEntryRow | null>(null); // optional single "current aggregated" (kept for backward compatibility)
  const [note, setNote] = useState<string>("");
  const [mood, setMood] = useState<string | null>(null);

  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

  // Verse / reflection timer
  const [showModal, setShowModal] = useState(false);
  const [verse, setVerse] = useState<Verse | null>(null);
  const [timerSec, setTimerSec] = useState<number>(360);
  const [canClaim, setCanClaim] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Stocks / portfolio
  const [stocks, setStocks] = useState<UserStockWithJoin[]>([]);
  const [totalValue, setTotalValue] = useState<number>(0);

  // UI totals for today (aggregated)
  const [todayCredits, setTodayCredits] = useState<number>(0);
  const [todayDebits, setTodayDebits] = useState<number>(0);

  // Utility: recalc today's totals for current habit (or all if no currentHabit)
  const recalcTodayTotals = (entries: DailyEntryRow[], habitId?: string | null) => {
    const today = todayISO();
    const filtered = entries.filter((e) => e.log_date === today && (!habitId || e.user_habit_id === habitId));
    const creditsSum = filtered.reduce((s, e) => s + (e.credits ?? 0), 0);
    const debitsSum = filtered.reduce((s, e) => s + (e.debits ?? 0), 0);
    setTodayCredits(creditsSum);
    setTodayDebits(debitsSum);
  };

  // ---------------- Fetch Habits ----------------
  useEffect(() => {
    supabase
      .from("habits")
      .select("*")
      .order("stage")
      .then((res) => {
        if (!res.error && res.data) setHabits(res.data as Habit[]);
        if (res.error) console.error("Error fetching habits:", res.error);
      });
  }, []);

  // ---------------- Fetch User Habits ----------------
  useEffect(() => {
    const fetchUserHabits = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData?.user?.id;
      if (!userId) return;

      const { data, error } = await supabase
        .from("user_habits")
        .select("*, habits(*)")
        .eq("user_id", userId)
        .order("start_date", { ascending: false });

      if (error) {
        console.error("Error fetching user_habits:", error);
        return;
      }
      if (data) {
        // data should be typed but may come with nested arrays; coerce safely
        const typedData = data as unknown as UserHabitWithHabit[];
        setUserHabits(typedData);

        const active = typedData.find((uh) => uh.is_active !== false);
        if (active) {
          setCurrentHabit(active);
          setSelectedHabitId(active.habit_id);
        }
      }
    };
    fetchUserHabits();
  }, []);

  // ---------------- Fetch Portfolio ----------------
// ---------------- Fetch Portfolio ----------------
useEffect(() => {
  const fetchPortfolio = async () => {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id ?? null;
    if (!userId) return;

    const { data: stocksData, error } = await supabase
      .from("user_stocks")
      .select("id, user_id, userhabitid, quantity, stock_value, awarded_at, user_habits(habits(name))")
      .eq("user_id", userId);

    if (error) {
      console.error("Error fetching stocks:", error);
      return;
    }

    if (stocksData) {
      const mappedData: UserStockWithJoin[] = (stocksData as Record<string, unknown>[]).map((raw) => {
        const id = getString(raw["id"]) ?? "";
        const user_id = getString(raw["user_id"]) ?? "";
        const user_habit_id = getString(raw["userhabitid"]) ?? getString(raw["user_habit_id"]) ?? null;
        const quantity = getNumber(raw["quantity"]) ?? 0;
        const stock_value = getNumber(raw["stock_value"]) ?? 0;
        const awarded_at = getString(raw["awarded_at"]) ?? null;

        // parse user_habits with nested habits

        let user_habits: UserStockWithJoin["user_habits"] = null;
        const uhRaw = raw["user_habits"];

        if (Array.isArray(uhRaw) && uhRaw.length > 0) {
          const firstUH = uhRaw[0] as Record<string, unknown>;
          const habitsRaw = firstUH["habits"];

          let habitObj: { name?: string | null } | null = null;
          if (Array.isArray(habitsRaw) && habitsRaw.length > 0) {
            const firstHabit = habitsRaw[0] as Record<string, unknown>;
            habitObj = { name: getString(firstHabit["name"]) ?? null };
          }

      user_habits = [
        {
        id: getString(firstUH["id"]) ?? undefined,
        user_id: getString(firstUH["user_id"]) ?? undefined,
        habit_id: getString(firstUH["habit_id"]) ?? undefined,
        stage: getNumber(firstUH["stage"]) ?? undefined,
        start_date: getString(firstUH["start_date"]) ?? undefined,
        end_date: getString(firstUH["end_date"]) ?? null,
        is_active: Boolean(firstUH["is_active"]),
        shares_allocated: getNumber(firstUH["shares_allocated"]) ?? null,
        created_at: getString(firstUH["created_at"]) ?? null,
        habits: habitObj ? [habitObj] : null,
        },
      ];
      }

        return {
          id,
          user_id,
          user_habit_id,
          quantity,
          stock_value,
          awarded_at,
          user_habits,
        };
      });

      setStocks(mappedData);
      const total = mappedData.reduce((s, it) => s + it.quantity * it.stock_value, 0);
      setTotalValue(total);
    }
  };

  fetchPortfolio();
}, []);


  // --------------- Fetch a verse --------------------
  useEffect(() => {
    const fetchVerse = async () => {
      const { data, error } = await supabase.from("verses").select("*").limit(1).single();
      if (error) {
        console.error("Error fetching verse:", error);
        return;
      }
      if (data) setVerse(data as Verse);
    };
    fetchVerse();
  }, []);

  // ---------------- Fetch Daily Entries ----------------
  // fetch all entries for user (we'll filter in UI per habit/day)
  useEffect(() => {
    const fetchEntries = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData?.user?.id;
      if (!userId) return;

      const { data, error } = await supabase
        .from("daily_entries")
        .select("*")
        .eq("user_id", userId)
        .order("entry_time", { ascending: false });

      if (error) {
        console.error("Error fetching daily entries:", error);
        return;
      }

      if (data) {
        // coerce to DailyEntryRow[] (the generated type may or may not include entry_time)
        const typed = data as unknown as DailyEntryRow[];
        setDailyEntries(typed);
        recalcTodayTotals(typed, currentHabit?.id ?? null);
      }
    };

    fetchEntries();
    // also refresh when currentHabit changes so totals update
  }, [currentHabit]);

  // ---------------- Add Note (insert) ----------------
  const handleSaveNote = async (isCredit: boolean) => {
    if (!note.trim()) return alert("Please enter a note.");

    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) return alert("User not logged in.");

    const payload: DailyEntryInsert = {
      user_id: userId,
      log_date: todayISO(),
      note: note.trim(),
      credits: isCredit ? 1 : 0,
      debits: isCredit ? 0 : 1,
      user_habit_id: currentHabit?.id ?? null,
      habit_id: currentHabit?.habit_id ?? null,
    };

    const { data, error } = await supabase.from("daily_entries").insert([payload]).select().single();
    if (error || !data) {
      console.error("Insert note error:", error);
      return alert("❌ Could not save note. Try again.");
    }

    // update client-side state
    setDailyEntries((prev) => [data as DailyEntryRow, ...prev]);
    // recalc totals for today
    recalcTodayTotals([data as DailyEntryRow, ...dailyEntries], currentHabit?.id ?? null);
    // clear note
    setNote("");

    // trigger email (digest) for new note
    try {
      const email = userData?.user?.email ?? null;
      if (email) {
        await sendLogEmail(userId, email);
      }
    } catch (err) {
      console.error("Error triggering note digest email:", err);
    }
  };

  // ---------------- Save Daily Log (reflection + note) ----------------
  const saveDailyLog = async () => {
    if (!currentHabit) return alert("No habit selected");
    if (!note.trim()) return alert("Please write a reflection before saving.");
    if (note.length > 1000) return alert("Reflection too long. Max 1000 chars.");

    try {
      const { data: userAuth } = await supabase.auth.getUser();
      const userId = userAuth?.user?.id ?? null;
      const email = userAuth?.user?.email ?? null;
      if (!userId || !email) return alert("User not logged in.");

      const reflectionCredits = canClaim ? 6 : 0;

      const payload: DailyEntryInsert = {
        user_id: userId,
        user_habit_id: currentHabit!.id,
        habit_id: currentHabit!.habit_id,
        log_date: todayISO(),
        note: note.trim(),
        credits: reflectionCredits,
        debits: 0,
        mood: mood ?? null,
        reflected: canClaim ? true : false,
        verse_id: verse?.id ?? null,
      };

      const { data, error } = await supabase.from("daily_entries").insert([payload]).select().single();
      if (error || !data) {
        console.error("Failed saving log (insert):", error);
        return alert("❌ Could not save log. Please try again.");
      }

      setDailyEntry(data as DailyEntryRow);
      setDailyEntries((prev) => [data as DailyEntryRow, ...prev]);
      recalcTodayTotals([data as DailyEntryRow, ...dailyEntries], currentHabit?.id ?? null);
      setNote(data.note ?? "");
      alert("✅ Daily log saved successfully!");

      if (reflectionCredits > 0) {
        await sendLogEmail(userId, email);
      }

      const daysDone = dateDiffDays(currentHabit!.start_date, todayISO()) + 1;
      if (daysDone >= 6) {
        alert(`🎉 Stage ${currentHabit!.stage} completed! Next stage unlocked.`);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error saving daily log.");
    }
  };

  // ---------------- Send Daily Log Email ----------------
  const sendLogEmail = async (userId: string, email: string) => {
    const sixDaysAgo = new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    const { data: notes } = await supabase
      .from("daily_entries")
      .select("log_date, note")
      .eq("user_id", userId)
      .gte("log_date", sixDaysAgo)
      .order("log_date", { ascending: true });

    if (!notes || notes.length === 0) return;

    await fetch("/api/sendDailyEmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, notes }),
    });
  };

  // ---------------- Log Mood (insert single mood entry) ----------------
  const logMood = async (emoji: string) => {
    if (!currentHabit) return;
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) return;

    const { data } = await supabase
      .from("daily_entries")
      .insert([
        {
          user_id: userId,
          log_date: todayISO(),
          note: null,
          credits: 0,
          debits: 0,
          mood: emoji,
          user_habit_id: currentHabit.id,
          habit_id: currentHabit.habit_id,
        },
      ])
      .select()
      .single();

    if (data) setDailyEntries((prev) => [data as DailyEntryRow, ...prev]);
    setMood(emoji);
    recalcTodayTotals([...(data ? [data as DailyEntryRow] : []), ...dailyEntries], currentHabit?.id ?? null);
  };

  // ---------------- Habit locking & selection ----------------
  const lockHabit = async (habit: Habit) => {
    if (currentHabit) {
      const daysPassed = dateDiffDays(currentHabit.start_date, todayISO());
      if (daysPassed < 6) {
        alert(`⏳ Finish your current habit first. ${6 - daysPassed} days left.`);
        return;
      }
    }

    const { data: userResult, error: userError } = await supabase.auth.getUser();
    if (userError || !userResult?.user?.id) {
      console.error("Auth error:", userError);
      alert("⚠ Please log in first.");
      return;
    }

    const userId = userResult.user.id;

    const { data, error } = await supabase
      .from("user_habits")
      .insert([
        {
          user_id: userId,
          habit_id: habit.id,
          stage: habit.stage,
          start_date: todayISO(),
          is_active: true,
        },
      ])
      .select("*, habits(*)")
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      alert(`❌ Could not select habit. ${error.message}`);
      return;
    }

    if (data) {
      setCurrentHabit(data as UserHabitRow);
      setSelectedHabitId(habit.id);
      setUserHabits((prev) => [data as UserHabitWithHabit, ...prev]);
      alert(`✔ Habit chosen: ${habit.name}`);
    }
  };

  // ---------------- Add credit/debit events (used by the +Credit / +Debit buttons) ----------------
  // We now insert a delta row for each button press
  const addCreditForCurrentHabit = async (noteText: string | null = null, amount = 1) => {
    if (!currentHabit) return alert("No active habit selected");
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) return alert("Please log in");

    const payload: DailyEntryInsert = {
      user_id: userId,
      log_date: todayISO(),
      note: noteText ?? null,
      credits: amount,
      debits: 0,
      user_habit_id: currentHabit.id,
      habit_id: currentHabit.habit_id,
    };

    const { data, error } = await supabase.from("daily_entries").insert([payload]).select().single();
    if (error || !data) {
      console.error("Error inserting credit:", error);
      return alert("Could not save credit");
    }

    setDailyEntries((prev) => [data as DailyEntryRow, ...prev]);
    recalcTodayTotals([data as DailyEntryRow, ...dailyEntries], currentHabit?.id ?? null);

    try {
      const email = userData?.user?.email ?? null;
      if (email) await sendLogEmail(userId, email);
    } catch (err) {
      console.error("Error sending digest after credit:", err);
    }
  };

  const addDebitForCurrentHabit = async (noteText: string | null = null, amount = 1) => {
    if (!currentHabit) return alert("No active habit selected");
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    if (!userId) return alert("Please log in");

    const payload: DailyEntryInsert = {
      user_id: userId,
      log_date: todayISO(),
      note: noteText ?? null,
      credits: 0,
      debits: amount,
      user_habit_id: currentHabit.id,
      habit_id: currentHabit.habit_id,
    };

    const { data, error } = await supabase.from("daily_entries").insert([payload]).select().single();
    if (error || !data) {
      console.error("Error inserting debit:", error);
      return alert("Could not save debit");
    }

    setDailyEntries((prev) => [data as DailyEntryRow, ...prev]);
    recalcTodayTotals([data as DailyEntryRow, ...dailyEntries], currentHabit?.id ?? null);

    try {
      const email = userData?.user?.email ?? null;
      if (email) await sendLogEmail(userId, email);
    } catch (err) {
      console.error("Error sending digest after debit:", err);
    }
  };

  // ---------------- Claim reflection credits (from verse modal) ----------------
  const claimReflectionCredits = async () => {
    if (!currentHabit) return alert("No active habit");
    const additionalCredits = 6;
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id;
    const email = userData?.user?.email ?? null;
    if (!userId) return alert("Please log in");

    const payload: DailyEntryInsert = {
      user_id: userId,
      log_date: todayISO(),
      note: `Reflection: ${verse?.text?.slice(0, 120) ?? ""}`,
      credits: additionalCredits,
      debits: 0,
      user_habit_id: currentHabit.id,
      habit_id: currentHabit.habit_id,
      reflected: true,
      verse_id: verse?.id ?? null,
    };

    const { data, error } = await supabase.from("daily_entries").insert([payload]).select().single();
    if (error || !data) {
      console.error("Error inserting reflection credits:", error);
      return alert("Could not award reflection credits");
    }

    setDailyEntries((prev) => [data as DailyEntryRow, ...prev]);
    recalcTodayTotals([data as DailyEntryRow, ...dailyEntries], currentHabit?.id ?? null);

    setShowModal(false);
    setCanClaim(false);

    try {
      if (email) await sendLogEmail(userId, email);
    } catch (err) {
      console.error("Error sending digest after reflection:", err);
    }

    alert(`✅ +${additionalCredits} credits awarded for reflection`);
  };

  // ---------------- Stage unlocking calculation ----------------
  const unlockedStage = (() => {
    let maxStage = 1;
    userHabits.forEach((uh) => {
      const days = dateDiffDays(uh.start_date, todayISO());
      if (days >= 6) maxStage = Math.max(maxStage, uh.stage + 1);
    });
    return maxStage;
  })();

  // ---------------- Pie Chart data (unchanged) ----------------
  const pieData =
  stocks.length === 0
    ? demoPieData
    : {
        labels: stocks.map((s) => {
          const uh = s.user_habits?.[0]; // first user_habit if exists
          const habit = uh?.habits?.[0]; // first habit inside user_habit
          return habit?.name ?? "Habit";
        }),
        datasets: [
          {
            data: stocks.map((s) => (s.quantity ?? 0) * (s.stock_value ?? 0)),
            backgroundColor: stocks.map(
              (_, idx) => demoStocks[idx % demoStocks.length].color
            ),
          },
        ],
      };

  // ---------------- Render ----------------
  return (
    <main className="p-6 bg-gradient-to-b from-slate-50 to-slate-100 min-h-screen">
      {/* Portfolio */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-bold mb-4">📊 Habit Stock Portfolio</h2>
        <Pie data={pieData} options={pieOptions} />
        <p className="mt-2 text-right font-semibold text-teal-600">Total Value: ₹{totalValue}</p>
      </section>

      {/* Mood */}
      <section className="bg-white p-6 rounded-xl shadow mb-8 text-center">
        <h2 className="text-lg font-semibold mb-4">How do you feel?</h2>
        <div className="flex justify-center gap-4">
          {["😃", "🙂", "😐", "😔", "😭"].map((m) => (
            <button key={m} onClick={() => logMood(m)} className={`text-3xl ${mood === m ? "ring-2 ring-emerald-500" : ""}`}>
              {m}
            </button>
          ))}
        </div>
        {mood && <p className="mt-2 text-emerald-600">Mood logged: {mood}</p>}
      </section>

      {/* Daily Notes Section */}
      {currentHabit && (
        <section className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-lg font-semibold mb-2">
            Current Habit: <span className="text-emerald-600">{currentHabit.habits?.name}</span>
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Stage {currentHabit.stage} • Days Completed: {dateDiffDays(currentHabit.start_date, todayISO()) + 1} / 6
          </p>
          {/*
          <p className="text-sm text-gray-600 mb-2">
            Working on: <span className="text-emerald-600">{currentHabit.habits?.name}</span>
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Days Completed: {Math.min(dateDiffDays(currentHabit.start_date, todayISO()), 6)} / 6
          </p>
           */}
          <textarea
            value={note}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNote(e.target.value)}
            placeholder="Write your reflection or short note..."
            className="w-full border rounded p-2 mb-4"
          />

          <div className="flex gap-4 mb-4">
            <button
              className="px-4 py-2 bg-emerald-500 text-white rounded"
              onClick={() => handleSaveNote(true)}
            >
              + Credit
            </button>
            <button
              className="px-4 py-2 bg-red-500 text-white rounded"
              onClick={() => handleSaveNote(false)}
            >
              + Debit
            </button>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            Todays totals — Credits: <strong>{todayCredits}</strong> | Debits: <strong>{todayDebits}</strong>
          </p>

         <ul className="space-y-2">
          {dailyEntries
            .filter((entry) => entry.user_habit_id === currentHabit.id)
            .slice(0,6)   // 👈 only show last 6
            .map((entry) => {
            // determine display time: prefer entry_time if present, otherwise created_at
            const timeStr = hasEntryTime(entry)
              ? entry.entry_time
              : (entry.created_at ?? "");
              return (
              <li
                key={entry.id}
                className="p-3 border rounded bg-gray-50 flex justify-between"
                >
              <div>
              <p className="text-sm text-gray-800">
              {entry.note ?? "(Mood / empty note)"}
                </p>
                <p className="text-xs text-gray-500">
                  {timeStr ? new Date(timeStr).toLocaleString() : ""}
                </p>
              </div>
              <span
              className={`font-semibold ${
              (entry.credits ?? 0) > 0
                ? "text-green-600"
                : (entry.debits ?? 0) > 0
                ? "text-red-600"
                : ""
                }`}
              >
              {(entry.credits ?? 0) > 0
              ? `+${entry.credits}`
              : (entry.debits ?? 0) > 0
              ? `-${entry.debits}`
              : ""}
              </span>
              </li>
              );
              })}
            </ul>

        </section>
      )}

      {/* Daily Log / aggregated actions 
      {currentHabit && (
        <section className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-lg font-semibold mb-2">
            Current Habit: <span className="text-emerald-600">{currentHabit.habits?.name}</span>
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Stage {currentHabit.stage} • Days Completed: {dateDiffDays(currentHabit.start_date, todayISO()) + 1} / 6
          </p>
          <p className="text-sm text-gray-600 mb-2">
            Working on: <span className="text-emerald-600">{currentHabit.habits?.name}</span>
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Days Completed: {Math.min(dateDiffDays(currentHabit.start_date, todayISO()), 6)} / 6
          </p>

          <div className="flex gap-4 mb-4">
            <button
              className="px-4 py-2 bg-emerald-500 text-white rounded"
              onClick={() => addCreditForCurrentHabit(null, 1)}
            >
              + Credit
            </button>
            <button
              className="px-4 py-2 bg-red-500 text-white rounded"
              onClick={() => addDebitForCurrentHabit(null, 1)}
            >
              + Debit
            </button>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            Credits today (all notes): {todayCredits} | Debits today (all notes): {todayDebits}
          </p>

          <button
            onClick={saveDailyLog}
            className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
          >
            Save Daily Log (save reflection note & possible +6 credits)
          </button>
        </section>
      )}
      */}
      
      {/* Verse Reflection Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-white max-w-lg w-full rounded-2xl p-6 shadow-xl relative"
          >
            <h3 className="text-2xl font-bold mb-3 text-slate-800 flex items-center">🌿 Reflection Verse</h3>
            <div className="mb-6">
              <p className="italic text-sm text-gray-500 mb-2">Today&apos;s Verse</p>
              <motion.div className="text-gray-700 leading-relaxed">
                {verse?.text || "Loading..."}
              </motion.div>
              {verse?.meaning && (
                <motion.div className="text-sm text-purple-700 mt-3 border-l-4 border-purple-300 pl-3 italic">
                  {verse.meaning}
                </motion.div>
              )}
            </div>

            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                Time Remaining:{" "}
                <span className="font-semibold text-slate-800">
                  {Math.floor(timerSec / 60)}:{String(timerSec % 60).padStart(2, "0")}
                </span>
              </p>
              <p className="text-xs text-emerald-600">Stay present for 6 minutes 🌸</p>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowModal(false);
                  if (timerRef.current) {
                    window.clearInterval(timerRef.current);
                    timerRef.current = null;
                  }
                }}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Close
              </button>
              <button
                disabled={!canClaim}
                onClick={claimReflectionCredits}
                className={`px-4 py-2 rounded-lg font-semibold shadow ${
                  canClaim ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-gray-400 text-white cursor-not-allowed"
                }`}
              >
                {canClaim ? "✅ Claim +6 Credits" : "⏳ Reflecting..."}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Verse Reflection Trigger */}
      <section className="bg-white p-6 rounded-xl shadow mb-8 text-center">
        <h2 className="text-lg font-semibold mb-3">🌿 Daily Reflection</h2>
        <button
          onClick={() => {
            setShowModal(true);
            setTimerSec(360);
            setCanClaim(false);
            if (timerRef.current) window.clearInterval(timerRef.current);
            timerRef.current = window.setInterval(() => {
              setTimerSec((prev) => {
                if (prev <= 1) {
                  if (timerRef.current) {
                    window.clearInterval(timerRef.current);
                    timerRef.current = null;
                  }
                  setCanClaim(true);
                  return 0;
                }
                return prev - 1;
              });
            }, 1000);
          }}
          className="px-6 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Start 6-Minute Reflection
        </button>
      </section>

      {/* Stages */}
      {[1, 2, 3].map((stage, idx) => {
        const isUnlocked = stage <= unlockedStage;
        return (
          <motion.div
            key={stage}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className={`mb-6 p-6 rounded-xl shadow ${isUnlocked ? "bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100" : "bg-slate-100 opacity-60"}`}
          >
            <h3 className="font-bold text-lg mb-4">
              Stage {stage} {isUnlocked ? "" : "🔒"}
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {habits.filter((h) => h.stage === stage).map((habit) => (
                <div
                  key={habit.id}
                  onClick={() => isUnlocked && lockHabit(habit)}
                  className={`p-4 rounded-lg border ${isUnlocked ? "hover:bg-emerald-50 cursor-pointer" : "cursor-not-allowed opacity-60"}`}
                >
                  <p className="font-medium">{habit.name}</p>
                  <p className="text-sm text-slate-500">{habit.description}</p>
                  {selectedHabitId === habit.id && <p className="text-xs text-emerald-600">✔ Selected</p>}
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}
    </main>
  );
}

