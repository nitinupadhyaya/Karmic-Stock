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
type Blog = Database["public"]["Tables"]["blogs"]["Row"];

//const [dailyEntries, setDailyEntries] = useState<DailyEntryRow[]>([]);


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
    } | null; // <-- single object, not array
  } | null; // <-- single object, not array
};

{/*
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
*/}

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

// Helper: get current date ISO string
const todayISO = () => new Date().toISOString().split("T")[0];

// Helper: get days difference (int)
const dateDiffDays = (start: string, end: string) =>
  Math.floor((new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24));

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

// Helper: habit completed or locked?
const isHabitCompleted = (habit: UserHabitWithHabit | null): boolean => {
  if (!habit) return true; // no habit means no logging allowed
  const daysDone = dateDiffDays(habit.start_date, todayISO()) + 1;
  return daysDone > 6 || habit.is_active === false;
};

// Add completed habit as stock
const addCompletedHabitToStocks = async (completedHabit: UserHabitWithHabit) => {
  const { data: userAuth } = await supabase.auth.getUser();
  const userId = userAuth?.user?.id ?? null;
  if (!userId) return;

  const { data: sums, error: sumsError } = await supabase
    .from("daily_entries")
    .select("sum_credits:sum(credits), sum_debits:sum(debits)")
    .eq("user_id", userId)
    .eq("user_habit_id", completedHabit.id)
    .gte("log_date", completedHabit.start_date!)
    .lte("log_date", completedHabit.end_date! || todayISO())
    .single();

  if (sumsError) {
    console.error("Error fetching credits/debits sums:", sumsError);
    return;
  }

  const totalCredits = typeof sums?.sum_credits === "number" ? sums.sum_credits : 0;
  const totalDebits = typeof sums?.sum_debits === "number" ? sums.sum_debits : 0;
  const netValue = Math.max(totalCredits - totalDebits, 0);
  const quantity = 108;

  try {
    const { error: insertError } = await supabase.from("user_stocks").insert([
      {
        user_id: userId,
        user_habit_id: completedHabit.id,
        quantity,
        stock_value: netValue,
        awarded_at: new Date().toISOString(),
      },
    ]);
    if (insertError && insertError.code !== "23505") {
      // Ignore unique violation errors but log others
      console.error("Failed to insert completed habit as stock:", insertError);
    } else {
      console.log("Inserted completed habit stock with dynamic value:", netValue);
    }
  } catch (err) {
    console.error("Insert error:", err);
  }
};

// Updated auto-complete function for elapsed habits
const autoCompleteElapsedHabits = async (userId: string) => {
  const sixDaysAgo = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  // Fetch active habits started before or on sixDaysAgo
  const { data: habits, error } = await supabase
    .from("user_habits")
    .select("id, start_date, is_active")
    .eq("user_id", userId)
    .eq("is_active", true)
    .lte("start_date", sixDaysAgo);

  if (error) {
    console.error("Error auto-completing habits:", error);
    return;
  }
  if (!habits || habits.length === 0) return;

  for (const habit of habits) {
    // Mark habit complete
    const { error: updateError } = await supabase
      .from("user_habits")
      .update({ is_active: false, end_date: new Date().toISOString() })
      .eq("id", habit.id);

    if (updateError) {
      console.error(`Error completing habit ${habit.id}:`, updateError);
      continue;
    }

    // Calculate credits/debits sums for the habit
    const { data: sums, error: sumsError } = await supabase
      .from("daily_entries")
      .select("sum_credits:sum(credits), sum_debits:sum(debits)")
      .eq("user_id", userId)
      .eq("user_habit_id", habit.id)
      .gte("log_date", habit.start_date!)
      .lte("log_date", new Date().toISOString())
      .single();

    if (sumsError) {
      console.error(`Error fetching credit/debit sums for habit ${habit.id}:`, sumsError);
      continue;
    }

    const totalCredits = typeof sums?.sum_credits === "number" ? sums.sum_credits : 0;
    const totalDebits = typeof sums?.sum_debits === "number" ? sums.sum_debits : 0;
    const netValue = Math.max(totalCredits - totalDebits, 0);
    const quantity = 108; // Or your business logic for quantity

    // Insert corresponding stock immediately
    const { error: insertError } = await supabase.from("user_stocks").insert([
      {
        user_id: userId,
        user_habit_id: habit.id,
        quantity,
        stock_value: netValue,
        awarded_at: new Date().toISOString(),
      },
    ]);

    if (insertError && insertError.code !== "23505") {
      console.error(`Failed to insert stock for habit ${habit.id}:`, insertError);
    } else {
      console.log(`Inserted stock for completed habit ${habit.id} with value ${netValue}`);
    }
  }
};

const syncCompletedHabitsToStocks = async () => {
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData?.user?.id ?? null;
  if (!userId) return;

  // 1. Fetch completed habits with non-null end_date and inactive status
  const { data: completedHabits, error: habitsError } = await supabase
    .from("user_habits")
    .select("id, start_date, end_date, is_active")
    .eq("user_id", userId)
    .not("end_date", "is", null)  // end_date IS NOT NULL
    .eq("is_active", false);

  if (habitsError) {
    console.error("Error fetching completed habits for sync:", habitsError);
    return;
  }
  if (!completedHabits || completedHabits.length === 0) return; // Nothing to sync

  // 2. Fetch existing stocks to check which habits already have stocks

  const { data: stocksData, error: stocksError } = await supabase
    .from('user_stocks')
    .select(`
      id,
      user_id,
      user_habit_id,
      quantity,
      stock_value,
      awarded_at,
      user_habits (
      habits (
        name
      )
    )
  `)
    .eq('user_id', userId);


  if (stocksError) {
    console.error("Error fetching stocks for sync:", stocksError);
    return;
  }
  console.log("Stocks data fetched:", stocksData); // Add this line
  const stockedHabitIds = new Set(stocksData?.map((s) => s.user_habit_id) ?? []);

  // 3. For each completed habit missing a stock, insert one with dynamic stock_value
  for (const habit of completedHabits) {
    if (!stockedHabitIds.has(habit.id)) {
      // Calculate dynamic stock_value from credits and debits for that habit
      const { data: sums, error: sumsError } = await supabase
        .from("daily_entries")
        .select("sum_credits:sum(credits), sum_debits:sum(debits)")
        .eq("user_id", userId)
        .eq("user_habit_id", habit.id)
        .gte("log_date", habit.start_date!)
        .lte("log_date", habit.end_date! || todayISO())
        .single();

      if (sumsError) {
        console.error(`Error fetching credit/debit sums for habit ${habit.id}:`, sumsError);
        continue; // skip this habit on error
      }

      const totalCredits = typeof sums?.sum_credits === "number" ? sums.sum_credits : 0;
      const totalDebits = typeof sums?.sum_debits === "number" ? sums.sum_debits : 0;
      const netValue = Math.max(totalCredits - totalDebits, 0);
      const quantity = 108; // or your preferred fixed quantity

      try {
        const { error: insertError } = await supabase.from("user_stocks").insert([
          {
            user_id: userId,
            user_habit_id: habit.id,
            quantity,
            stock_value: netValue,
            awarded_at: new Date().toISOString(),
          },
        ]);

        if (insertError && insertError.code !== "23505") {
          // Log anything but unique constraint violation error
          console.error(`Failed to insert stock for habit ${habit.id}:`, insertError);
        } else {
          console.log(`Inserted stock for completed habit ${habit.id} with value ${netValue}`);
        }
      } catch (e) {
        console.error(`Unexpected error inserting stock for habit ${habit.id}:`, e);
      }
    }
  }
};


// Main Component
export default function DashboardPage() {
  // Core state
  const [habits, setHabits] = useState<Habit[]>([]);
  const [userHabits, setUserHabits] = useState<UserHabitWithHabit[]>([]);
  const [currentHabit, setCurrentHabit] = useState<UserHabitWithHabit | null>(null);

  const [dailyEntries, setDailyEntries] = useState<DailyEntryRow[]>([]);
  const [, setDailyEntry] = useState<DailyEntryRow | null>(null);
  const [note, setNote] = useState<string>("");
  const [mood, setMood] = useState<string | null>(null);

  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [verse, setVerse] = useState<Verse | null>(null);
  const [timerSec, setTimerSec] = useState<number>(360);
  const [canClaim, setCanClaim] = useState(false);
  const timerRef = useRef<number | null>(null);

  const [stocks, setStocks] = useState<UserStockWithJoin[]>([]);
  const [totalValue, setTotalValue] = useState<number>(0);

  const [todayCredits, setTodayCredits] = useState<number>(0);
  const [todayDebits, setTodayDebits] = useState<number>(0);

  const recalcTodayTotals = (entries: DailyEntryRow[], habitId?: string | null) => {
    const today = todayISO();
    const filtered = entries.filter((e) => e.log_date === today && (!habitId || e.user_habit_id === habitId));
    const creditsSum = filtered.reduce((s, e) => s + (e.credits ?? 0), 0);
    const debitsSum = filtered.reduce((s, e) => s + (e.debits ?? 0), 0);
    setTodayCredits(creditsSum);
    setTodayDebits(debitsSum);
  };


  useEffect(() => {
    const initialize = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData?.user?.id;
      if (!userId) return;
      await autoCompleteElapsedHabits(userId);
      await syncCompletedHabitsToStocks();
      await fetchPortfolio();
      await fetchUserHabits();
    };
    initialize();
  }, []);


  // Fetch habits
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

  // Fetch user habits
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
      const typedData = data as UserHabitWithHabit[];
      setUserHabits(typedData);

      const active = typedData.find((uh) => uh.is_active !== false);
      if (active) {
        setCurrentHabit(active);
        setSelectedHabitId(active.habit_id);
      } else {
        setCurrentHabit(null);
        setSelectedHabitId(null);
      }
    }
  };

  // Fetch stocks portfolio

  const fetchPortfolio = async () => {
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData?.user?.id ?? null;
  if (!userId) return;

  const { data: stocksData, error } = await supabase
    .from("user_stocks")
    .select("id, user_id, user_habit_id, quantity, stock_value, awarded_at, user_habits(id,habit_id,stage,start_date,end_date,is_active,shares_allocated,created_at,habits (id,name))")
    .eq("user_id", userId);

  if (error) {
    console.error("Error fetching stocks:", error);
    return;
  }

  if (stocksData) {
  const mappedData: UserStockWithJoin[] = (stocksData as UserStockWithJoin[]).map((raw) => {
  //const mappedData: UserStockWithJoin[] = (stocksData as any[]).map((raw) => {
  // Supabase returns user_habits and habits as objects for single/unique relations
  let userHabits = null;
  if (raw["user_habits"]) {
    const uh = raw["user_habits"];
    let habits = null;
    if (uh["habits"]) {
  const h = uh["habits"];
  habits = { name: typeof h["name"] === "string" ? h["name"] : null };
  }

  userHabits = {
  id: typeof uh["id"] === "string" ? uh["id"] : null,
  user_id: typeof uh["user_id"] === "string" ? uh["user_id"] : null,
  habit_id: typeof uh["habit_id"] === "string" ? uh["habit_id"] : null,
  stage: typeof uh["stage"] === "number" ? uh["stage"] : null,
  start_date: typeof uh["start_date"] === "string" ? uh["start_date"] : null,
  end_date: typeof uh["end_date"] === "string" ? uh["end_date"] : null,
  is_active: typeof uh["is_active"] === "boolean" ? uh["is_active"] : null,
  shares_allocated: typeof uh["shares_allocated"] === "number" ? uh["shares_allocated"] : null,
  created_at: typeof uh["created_at"] === "string" ? uh["created_at"] : null,
  habits,
  };

  }

  return {
    id: typeof raw["id"] === "string" ? raw["id"] : "",
    user_id: typeof raw["user_id"] === "string" ? raw["user_id"] : "",
    user_habit_id: typeof raw["user_habit_id"] === "string" ? raw["user_habit_id"] : null,
    quantity: typeof raw["quantity"] === "number" ? raw["quantity"] : 0,
    stock_value: typeof raw["stock_value"] === "number" ? raw["stock_value"] : 0,
    awarded_at: typeof raw["awarded_at"] === "string" ? raw["awarded_at"] : null,
    user_habits: userHabits,
  } as UserStockWithJoin;
  });

    setStocks(mappedData);
    const total = mappedData.reduce((sum, stock) => sum + (stock.quantity ?? 0) * (stock.stock_value ?? 0), 0);
    setTotalValue(total);
  }
};

  useEffect(() => {
   
    fetchPortfolio();
  }, []);

  // Fetch verse & set
  useEffect(() => {
    const fetchVerse = async () => {
      const { data, error } = await supabase.from("verses").select("*").limit(1).single();
      if (error) {
        console.error("Error fetching verse:", error);
        return;
      }
      setVerse(data as Verse);
    };
    fetchVerse();
  }, []);

  {/*
  useEffect(() => {
    const fetchVerse = async () => {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("category", "Devotional Psychology")
      .order("created_at", { ascending: false })
      .limit(1);
  if (error) {
        console.error("Error fetching verse:", error);
        return;
      }
      setVerse(data as Blog);
    };
    fetchVerse();
  }, []);
  */}

  // Fetch daily entries, filtered later by habit/day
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
        const typed = data as DailyEntryRow[];
        setDailyEntries(typed);
        recalcTodayTotals(typed, currentHabit?.id ?? null);
      }
    };
    fetchEntries();
  }, [currentHabit]);

  // --- HANDLE NOTE SAVE ---
  const handleSaveNote = async (isCredit: boolean) => {
    if (!note.trim()) return alert("Please enter a note.");
    if (!currentHabit) return alert("No active habit selected");
    if (isHabitCompleted(currentHabit)) {
      alert("This habit stage is complete! Select a new habit to continue.");
      return;
    }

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

    setDailyEntries((prev) => [data as DailyEntryRow, ...prev]);
    recalcTodayTotals([data as DailyEntryRow, ...dailyEntries], currentHabit?.id ?? null);
    setNote("");

    try {
      const email = userData?.user?.email ?? null;
      if (email) {
        await sendLogEmail(userId, email);
      }
    } catch (err) {
      console.error("Error triggering note digest email:", err);
    }
  };

  // --- SAVE DAILY LOG (reflection + note) ---
  const saveDailyLog = async () => {
    if (!currentHabit) return alert("No habit selected");
    if (!note.trim()) return alert("Please write a reflection before saving.");
    if (note.length > 1000) return alert("Reflection too long. Max 1000 chars.");

    if (isHabitCompleted(currentHabit)) {
      alert("This habit stage is complete! Select a new habit to continue.");
      return;
    }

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

      // Habit completion check & handling
      const daysDone = dateDiffDays(currentHabit!.start_date, todayISO()) + 1;
      if (daysDone >= 6) {
        alert(`🎉 Stage ${currentHabit!.stage} completed! Next stage unlocked.`);

        await supabase
        .from("user_habits")
        .update({ is_active: false, end_date: todayISO() })
        .eq("id", currentHabit!.id);

        await addCompletedHabitToStocks(currentHabit!);
        console.log("Completed habit stock added, fetching updated portfolio...");

        await fetchPortfolio();

        setCurrentHabit(null);
        setSelectedHabitId(null);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error saving daily log.");
    }
  };

  // --- Send daily email ---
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

  // --- Log Mood ---
  const logMood = async (emoji: string) => {
    if (!currentHabit) return;
    if (isHabitCompleted(currentHabit)) {
      alert("This habit stage is complete! Select a new habit to continue.");
      return;
    }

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

  // --- Lock Habit (select habit) ---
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

  // --- Add credit/debit with guard ---
  const addCreditForCurrentHabit = async (noteText: string | null = null, amount = 1) => {
    if (!currentHabit) return alert("No active habit selected");
    if (isHabitCompleted(currentHabit)) {
      alert("This habit stage is complete! Select a new habit to continue.");
      return;
    }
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
    if (isHabitCompleted(currentHabit)) {
      alert("This habit stage is complete! Select a new habit to continue.");
      return;
    }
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

  // --- Claim reflection credits guard ---
  const claimReflectionCredits = async () => {
    if (!currentHabit) return alert("No active habit");
    if (isHabitCompleted(currentHabit)) {
      alert("This habit stage is complete! Select a new habit to continue.");
      return;
    }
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

  // --- Unlock stage calculation ---

  const unlockedStage = (() => {
    if (userHabits.length === 0) return 1;

    // Count how many habits completed in each stage
    const stageCounts: Record<number, number> = {};

    userHabits.forEach(h => {
      if (isHabitCompleted(h)) {
      stageCounts[h.stage] = (stageCounts[h.stage] ?? 0) + 1;
      }
    });

    // Find highest unlocked stage: stages where >=6 habits completed + 1
    const sortedStages = Object.keys(stageCounts).map(Number).sort((a, b) => a - b);

    let maxStage = 1;
    for (const stage of sortedStages) {
      if (stageCounts[stage] >= 6) {
        maxStage = Math.max(maxStage, stage + 1);
      }
      }
    return maxStage;
    })();

// --- PieChart data ---
  const hasValidStocks = stocks.length > 0 && stocks.some(s => (s.quantity ?? 0) > 0 && (s.stock_value ?? 0) > 0);

  const pieData = stocks.length === 0
  ? demoPieData
  : {
      labels: stocks.map(stock => {
        return stock.user_habits?.habits?.name ?? "Unknown Habit";

      }),
      datasets: [
        {
          data: stocks.map(stock => (stock.quantity ?? 0) * (stock.stock_value ?? 0)),
          backgroundColor: stocks.map((_, idx) => demoStocks[idx % demoStocks.length].color),
        },
      ],
    };




  // --- Render ---
  return (
    <main className="p-6 bg-gradient-to-b from-slate-50 to-slate-100 min-h-screen">
      {/* Portfolio */}
      <section className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-bold mb-4">📊 Habit Stock Portfolio</h2>
        
        <Pie key={`${stocks.length}-${totalValue}`} data={pieData} options={pieOptions} />

        <p className="mt-2 text-right font-semibold text-teal-600">Total Value: ₹{totalValue}</p>
      </section>

      {/* Mood */}
      <section className="bg-white p-6 rounded-xl shadow mb-8 text-center">
        <h2 className="text-lg font-semibold mb-4">How do you feel?</h2>
        <div className="flex justify-center gap-4">
          {["😃", "🙂", "😐", "😔", "😭"].map((m) => (
            <button
              key={m}
              onClick={() => logMood(m)}
              className={`text-3xl ${mood === m ? "ring-2 ring-emerald-500" : ""}`}
            >
              {m}
            </button>
          ))}
        </div>
        {mood && <p className="mt-2 text-emerald-600">Mood logged: {mood}</p>}
      </section>

      {/* Habit Notes and Actions */}
      {currentHabit && !isHabitCompleted(currentHabit) ? (
        <section className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-lg font-semibold mb-2">
            Current Habit: <span className="text-emerald-600">{currentHabit.habits?.name}</span>
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Stage {currentHabit.stage} • Days Completed: {dateDiffDays(currentHabit.start_date, todayISO()) + 1} / 6
          </p>

          <textarea
            value={note}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNote(e.target.value)}
            placeholder="Write your reflection or short note..."
            className="w-full border rounded p-2 mb-4"
          />

          <div className="flex gap-4 mb-4">
            <button className="px-4 py-2 bg-emerald-500 text-white rounded" onClick={() => handleSaveNote(true)}>
              + Credit
            </button>
            <button className="px-4 py-2 bg-red-500 text-white rounded" onClick={() => handleSaveNote(false)}>
              + Debit
            </button>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            Todays totals — Credits: <strong>{todayCredits}</strong> | Debits: <strong>{todayDebits}</strong>
          </p>

          <ul className="space-y-2">
          {Array.isArray(dailyEntries) &&
          dailyEntries
          .filter(
          (entry): entry is DailyEntryRow =>
          entry !== null && entry.user_habit_id === currentHabit?.id
          )
          .slice(0, 6)
          .map((entry: DailyEntryRow) => {
          const timeStr =
          hasEntryTime(entry) && entry.entry_time
            ? entry.entry_time
            : String(entry["created_at"] ?? ""); // 👈 use bracket access instead of dot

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
      ) : (
        currentHabit && (
          <section className="bg-white p-6 rounded-xl shadow mb-8 text-center text-gray-600">
            <p>This habit is complete. Please select a new habit to continue logging.</p>
          </section>
        )
      )}

      {/* Remaining UI unchanged (verse modal, reflection trigger, stages, etc.) */}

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
                {verse?.original_verse || "Loading..."}
              </motion.div>
              <motion.div className="text-gray-700 leading-relaxed">
                {verse?.text}
              </motion.div>
              <motion.div className="text-gray-700 leading-relaxed italics">
                <p>Source-</p>{verse?.source}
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
              {habits
                .filter((h) => h.stage === stage)
                .map((habit) => {
                  const userHabit = userHabits.find((uh) => uh.habit_id === habit.id && uh.is_active !== false);
                  const daysDone = userHabit ? dateDiffDays(userHabit.start_date, todayISO()) + 1 : 0;
                  const locked = userHabit && (daysDone > 6 || userHabit.is_active === false);
                  return (
                    <div
                      key={habit.id}
                      onClick={() => !locked && isUnlocked && lockHabit(habit)}
                      className={`p-4 rounded-lg border ${
                        isUnlocked
                          ? locked
                            ? "cursor-not-allowed opacity-50"
                            : "cursor-pointer hover:bg-emerald-50"
                          : "cursor-not-allowed opacity-60"
                      }`}
                    >
                      <p className="font-medium">{habit.name}</p>
                      <p className="text-sm text-slate-500">{habit.description}</p>
                      {selectedHabitId === habit.id && <p className="text-xs text-emerald-600">✔ Selected</p>}
                      {locked && <p className="text-xs text-red-500">Locked / Completed</p>}
                    </div>
                  );
                })}
            </div>
          </motion.div>
        );
      })}
    </main>
  );
}

