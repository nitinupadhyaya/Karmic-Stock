"use client";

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
// Join for stocks
type UserStockWithJoin = UserStockRow & {
  user_habits?: {
    habits?: {
      name?: string | null;
    } | null;
  } | null;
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

// ========================
// Main Component
// ========================
export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  //const [userHabits, setUserHabits] = useState<UserHabitRow[]>([]);
  //const [currentHabit, setCurrentHabit] = useState<UserHabitRow | null>(null);
  const [userHabits, setUserHabits] = useState<UserHabitWithHabit[]>([]);
  const [currentHabit, setCurrentHabit] = useState<UserHabitWithHabit | null>(null);
  
  const [dailyEntry, setDailyEntry] = useState<DailyEntryRow | null>(null);
  const [stocks, setStocks] = useState<UserStockWithJoin[]>([]);
  const [totalValue, setTotalValue] = useState<number>(0);

  const [note, setNote] = useState<string>("");
  const [mood, setMood] = useState<string | null>(null);
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [verse, setVerse] = useState<Verse | null>(null);
  const [timerSec, setTimerSec] = useState<number>(360);
  const [canClaim, setCanClaim] = useState(false);
  const timerRef = useRef<number | null>(null);

  const [credits, setCredits] = useState(0);
  const [debits, setDebits] = useState(0);

  const calculateDaysCompleted = (start: string, end: string = todayISO()) => {
  const diff = dateDiffDays(start, end);
  return Math.min(diff, 6); // cap at 6
};

 // ---------------- NEW: Save Daily Log ----------------

 
  const saveDailyLog = async () => {
      if (!currentHabit) return alert("No habit selected");
      if (!note.trim()) return alert("Please write a reflection before saving.");
      if (note.length > 1000) return alert("Reflection too long. Max 1000 chars.");
  
      try {
        const { data: userAuth } = await supabase.auth.getUser();
        const userId = userAuth?.user?.id ?? null;
        const email = userAuth?.user?.email ?? null;
        if (!userId || !email) return alert("User not logged in.");
  
        // Calculate credits for reflection (if 6-min complete)
        const reflectionCredits = canClaim ? 6 : 0;
  
        // Prepare type-correct insert
        const payload: DailyEntryInsert = {
          user_id: userId,
          user_habit_id: currentHabit.id,
          habit_id: currentHabit.habit_id,
          log_date: todayISO(),
          note: note.trim(),
          credits: (dailyEntry?.credits ?? 0) + reflectionCredits,
          debits: dailyEntry?.debits ?? 0,
          mood: mood ?? null,
          reflected: canClaim ? true : false,
          verse_id: verse?.id ?? null,
        };
  
        const { data, error } = await supabase
          .from("daily_entries")
          .upsert(payload, { onConflict: "user_id,log_date,habit_id" })
          .select()
          .single();
  
        if (error || !data) {
          console.error("Failed saving log:", error);
          return alert("❌ Could not save log. Please try again.");
        }
  
        setDailyEntry(data as DailyEntryRow);
        setNote(data.note ?? "");
        setCredits(data.credits ?? 0);
        setDebits(data.debits ?? 0);
        alert("✅ Daily log saved successfully!");
  
        if (reflectionCredits > 0) {
          await sendLogEmail(userId, email);
        }
  
        const daysDone = dateDiffDays(currentHabit.start_date, todayISO()) + 1;
        if (daysDone >= 6) {
          alert(`🎉 Stage ${currentHabit.stage} completed! Next stage unlocked.`);
        }
      } catch (err) {
        console.error(err);
        alert("❌ Error saving daily log.");
      }
    };


  // ---------------- NEW: Save Daily Log ----------------
  {/* async function saveDailyLog() {
    if (!currentHabit) return;

    const user = (await supabase.auth.getUser()).data?.user;
    if (!user?.id) return;

    const { error } = await supabase
      .from("daily_entries")
      .upsert(
        {
          user_id: user.id,
          habit_id: currentHabit.habit_id,
          user_habit_id: currentHabit.id,
          log_date: todayISO(),
          note,
          credits,
          debits,
          mood,
        },
        { onConflict: "user_id,log_date,habit_id" }
      );

    if (error) {
      console.error("Error saving daily log:", error);
      alert("❌ Could not save log");
      return;
    }

    await sendLogEmail();

    setNote("");
    setCredits(0);
    setDebits(0);
    alert("✅ Daily log saved!");
  }
 */}
  
  // ---------------- NEW: Send Digest Email ----------------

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



 {/*
  async function sendLogEmail() {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      if (!user?.id || !user.email) return;

      const res = await fetch("/api/cron-sendEmails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, email: user.email }),
      });

      if (!res.ok) {
        console.error("Failed to trigger digest email", await res.text());
      }
    } catch (err) {
      console.error("Error sending digest email:", err);
    }
  }

  */}

  // ---------------- Fetch Habits ----------------
  useEffect(() => {
    supabase.from("habits").select("*").order("stage").then((res) => {
      if (!res.error && res.data) setHabits(res.data as Habit[]);
    });
  }, []);

  // ---------------- Fetch User Habits ----------------
  useEffect(() => {
    const fetchUserHabits = async () => {
      const userId = (await supabase.auth.getUser()).data?.user?.id;
      if (!userId) return;
      const { data } = await supabase
        .from("user_habits")
        .select("*, habits(*)")
        .eq("user_id", userId)
        .order("start_date", { ascending: false });
      if (data) {
      const typedData = data as UserHabitRow[];
      setUserHabits(typedData);

      // TypeScript now knows `uh` is UserHabitRow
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
        const mappedData: UserStockWithJoin[] = (stocksData as any[]).map(item => ({
        id: item.id,
        user_id: item.user_id,
        user_habit_id: item.userhabitid, // map snake_case in result to camelCase in TS type
        quantity: item.quantity,
        stock_value: item.stock_value,
        awarded_at: item.awarded_at,
        user_habits: item.user_habits
        ? Array.isArray(item.user_habits)
        ? item.user_habits[0] // pick first if array
        : item.user_habits
        : undefined,
        }));
        setStocks(mappedData);
      }
    };
    fetchPortfolio();
  }, []);


  // --------------- Fetch a verse -------------------- 
  useEffect(() => {
    const fetchVerse = async () => {
      const { data } = await supabase.from("verses").select("*").limit(1).single();
      if (data) setVerse(data as Verse);
    };
    fetchVerse();
  }, []);

  // ---------------- Fetch Daily Entry ----------------
  useEffect(() => {
    if (!currentHabit) return;
    const fetchEntry = async () => {
      const today = todayISO();
      const { data } = await supabase
        .from("daily_entries")
        .select("*")
        .eq("user_habit_id", currentHabit.id)
        .eq("log_date", today)
        .maybeSingle();
      if (data) {
        setDailyEntry(data as DailyEntryRow);
        setNote(data.note ?? "");
        setMood(data.mood ?? null);
      }
    };
    fetchEntry();
  }, [currentHabit]);

  // ---------------- Handlers ----------------
  
  
  const lockHabit = async (habit: Habit) => {
  if (currentHabit) {
    const daysPassed = dateDiffDays(currentHabit.start_date, todayISO());
    if (daysPassed < 6) {
      alert(`⏳ Finish your current habit first. ${6 - daysPassed} days left.`);
      return;
    }
  }

  // get logged-in user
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
    setUserHabits((prev) => [data as UserHabitRow, ...prev]);
    alert(`✔ Habit chosen: ${habit.name}`);
  }
};



const upsertDailyEntry = async (partial: Partial<DailyEntryRow>) => {
  if (!currentHabit) return;

  // 1. Get logged-in user
  const { data: userData, error: userError } = await supabase.auth.getUser();
  const userId = userData?.user?.id;
  const userEmail = userData?.user?.email;
  if (!userId || !userEmail) return;

  // 2. Clean note input
  const cleanedNote = partial.note?.trim();
  const noteToSave = cleanedNote === "" ? null : cleanedNote;

  // 3. Prepare payload (omit id, Supabase will handle)
  // 1. Prepare payload
const payload: DailyEntryInsert = {
      user_id: userId,
      user_habit_id: currentHabit.id,
      habit_id: currentHabit.habit_id,
      log_date: todayISO(),
      credits: partial.credits ?? dailyEntry?.credits ?? 0,
      debits: partial.debits ?? dailyEntry?.debits ?? 0,
      mood: partial.mood ?? dailyEntry?.mood ?? null,
      note: noteToSave ?? dailyEntry?.note ?? null,
      verse_id: partial.verse_id ?? dailyEntry?.verse_id ?? null,
      reflected: partial.reflected ?? dailyEntry?.reflected ?? null,
    };

// 2. Upsert (wrap payload in array)

  try {
    // 4. Upsert into Supabase
    const { data, error } = await supabase
  .from("daily_entries")
  .upsert([payload], { onConflict: "user_id,log_date,habit_id" })
  .select()
  .single();



    if (error) {
      console.error("Supabase upsert error:", error);
      alert("❌ Could not save log. Check RLS or network.");
      return;
    }

    if (data) {
      // 5. Update local state
      setDailyEntry(data);
      setNote(data.note ?? "");
      setMood(data.mood ?? null);

      // 6. Trigger email if note exists
      if (data.note) {
        try {
          await sendLogEmail(userId, userEmail);
        } catch (err) {
          console.error("Error sending habit log email:", err);
        }
      }
    }
  } catch (err) {
    console.error("Upsert failed:", err);
    alert("❌ Could not save log.");
  }
};



  {/*
  const updateHabitLog = async (creditsDelta = 0, debitsDelta = 0) => {
    await upsertDailyEntry({
      credits: (dailyEntry?.credits ?? 0) + creditsDelta,
      debits: (dailyEntry?.debits ?? 0) + debitsDelta,
      note,
    });
  };
  */}
  
  const updateHabitLog = async (creditsDelta = 0, debitsDelta = 0) => {
  if (!currentHabit) return;

  const newCredits = (dailyEntry?.credits ?? 0) + creditsDelta;
  const newDebits = (dailyEntry?.debits ?? 0) + debitsDelta;

  // Update Supabase
  await upsertDailyEntry({
    credits: newCredits,
    debits: newDebits,
    note,
  });

  // Update local state safely
  setDailyEntry((prev) =>
    prev
      ? { ...prev, credits: newCredits, debits: newDebits, note }
      : null
  );

  // --- Check if habit is completed (6 days) ---
  if (currentHabit.start_date) {
    const daysCompleted = calculateDaysCompleted(currentHabit.start_date);

    if (daysCompleted >= 6) {
      // Unlock next stage automatically
      const nextStage = currentHabit.stage + 1;
      setUserHabits((prev) =>
        prev.map((uh) =>
          uh.id === currentHabit.id
            ? { ...uh, is_active: false, end_date: todayISO() }
            : uh
        )
      );
      alert(`🎉 Habit stage ${currentHabit.stage} completed! Stage ${nextStage} unlocked.`);

      // Optionally, you can create a new habit row for next stage automatically
      // Or let user select next habit manually
    }
  }
};


  const logMood = async (emoji: string) => {
  if (!currentHabit) return;

  // Update Supabase
  await upsertDailyEntry({ mood: emoji, note });

  // Update local state
  setMood(emoji);
  setDailyEntry((prev) =>
    prev
      ? { ...prev, mood: emoji, note }
      : null
  );
};

 {/*
  const claimReflectionCredits = async () => {
    if (!currentHabit) return;
    await upsertDailyEntry({
      credits: (dailyEntry?.credits ?? 0) + 6,
      reflected: true,
      verse_id: verse?.id ?? null,
    });
    setShowModal(false);
    alert("✅ +6 credits awarded for reflection");
  };
  */}

  const claimReflectionCredits = async () => {
  if (!currentHabit) return;

  const additionalCredits = 6;

  await upsertDailyEntry({
    credits: (dailyEntry?.credits ?? 0) + additionalCredits,
    reflected: true,
    verse_id: verse?.id ?? null,
  });

  setDailyEntry((prev) =>
    prev
      ? {
          ...prev,
          credits: (prev.credits ?? 0) + additionalCredits,
          reflected: true,
          verse_id: verse?.id ?? null,
        }
      : null
  );

  setShowModal(false);
  alert(`✅ +${additionalCredits} credits awarded for reflection`);
};


  // ---------------- Stage Unlocking ----------------
  const unlockedStage = (() => {
    let maxStage = 1;
    userHabits.forEach((uh) => {
      const days = dateDiffDays(uh.start_date, todayISO());
      if (days >= 6) maxStage = Math.max(maxStage, uh.stage + 1);
    });
    return maxStage;
  })();

  // ---------------- Pie Chart ----------------
  const pieData = stocks.length === 0
    ? demoPieData
    : {
        labels: stocks.map((s) => s.user_habits?.habits?.name ?? "Habit"),
        datasets: [
          {
            data: stocks.map((s) => s.quantity * s.stock_value),
            backgroundColor: stocks.map((_, idx) => demoStocks[idx % demoStocks.length].color),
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

      {/* Daily Log Section */}
      {currentHabit && (
  <section className="bg-white p-6 rounded-xl shadow mb-8">
    <h2 className="text-lg font-semibold mb-2">
      Current Habit: <span className="text-emerald-600">{currentHabit.habits?.name}</span>
    </h2>
    <p className="text-sm text-gray-600 mb-4">
      Stage {currentHabit.stage} • Days Completed:{" "}
      {dateDiffDays(currentHabit.start_date, todayISO()) + 1} / 6
    </p>
    <p className="text-sm text-gray-600 mb-2">
  Working on: <span className="text-emerald-600">{currentHabit.habits?.name}</span>
</p>
<p className="text-sm text-gray-500 mb-4">
  Days Completed: {calculateDaysCompleted(currentHabit.start_date)} / 6
</p>


    <textarea
      value={note}
      onChange={(e) => setNote(e.target.value)}
      placeholder="Write your reflection..."
      className="w-full border rounded p-2 mb-4"
    />

    <div className="flex gap-4 mb-4">
      <button
        className="px-4 py-2 bg-emerald-500 text-white rounded"
        onClick={() => updateHabitLog(1, 0)}
      >
        + Credit
      </button>
      <button
        className="px-4 py-2 bg-red-500 text-white rounded"
        onClick={() => updateHabitLog(0, 1)}
      >
        + Debit
      </button>
    </div>

    <p className="mb-4 text-sm text-slate-500">
      Credits: {dailyEntry?.credits ?? 0} | Debits: {dailyEntry?.debits ?? 0}
    </p>

    <button
      onClick={saveDailyLog}
      className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
    >
      Save Daily Log
    </button>
  </section>
)}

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
                <motion.div
                  className="text-sm text-purple-700 mt-3 border-l-4 border-purple-300 pl-3 italic"
                >
                  {verse.meaning}
                </motion.div>
              )}
            </div>

            {/* Timer */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                Time Remaining:{" "}
                <span className="font-semibold text-slate-800">
                  {Math.floor(timerSec / 60)}:{String(timerSec % 60).padStart(2, "0")}
                </span>
              </p>
              <p className="text-xs text-emerald-600">Stay present for 6 minutes 🌸</p>
            </div>

            {/* Buttons */}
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
                  canClaim
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-gray-400 text-white cursor-not-allowed"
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
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = window.setInterval(() => {
              setTimerSec((prev) => {
                if (prev <= 1) {
                  clearInterval(timerRef.current!);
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
            className={`mb-6 p-6 rounded-xl shadow ${
              isUnlocked ? "bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100" : "bg-slate-100 opacity-60"
            }`}
          >
            <h3 className="font-bold text-lg mb-4">
              Stage {stage} {isUnlocked ? "" : "🔒"}
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {habits.filter((h) => h.stage === stage).map((habit) => (
                <div
                  key={habit.id}
                  onClick={() => isUnlocked && lockHabit(habit)}
                  className={`p-4 rounded-lg border ${
                    isUnlocked ? "hover:bg-emerald-50 cursor-pointer" : "cursor-not-allowed opacity-60"
                  }`}
                >
                  <p className="font-medium">{habit.name}</p>
                  <p className="text-sm text-slate-500">{habit.description}</p>
                  {selectedHabitId === habit.id && (
                    <p className="text-xs text-emerald-600">✔ Selected</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        );
      })}
    </main>
  );
}
   