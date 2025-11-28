"use client";

import { useEffect, useState } from "react";

// Activity Row
type ActivityRow = {
  id: number;
  title: string | null;
  url: string | null;
  analysis: string | null;
  created_at: string;
};

export default function FocusDashboard() {
  // ---------------------------
  // 1. ACTIVITY STATE
  // ---------------------------
  const [activities, setActivities] = useState<ActivityRow[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchActivities() {
    try {
      const res = await fetch("/api/activities");
      const data = await res.json();
      if (data?.ok) setActivities(data.activities ?? []);
    } catch (err) {
      console.error("Error fetching activities:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchActivities();
    const interval = setInterval(fetchActivities, 7000);
    return () => clearInterval(interval);
  }, []);

  // ---------------------------
  // 2. TASK TYPE SELECTION
  // ---------------------------
  const taskTypes = [
    "Research – Exploration",
    "Research – Deep Dive",
    "Routine Work",
    "Study / Homework",
    "Writing / Notes",
    "Coding"
  ];

  const [taskType, setTaskType] = useState<string>(
    typeof window !== "undefined"
      ? localStorage.getItem("taskType") || taskTypes[0]
      : taskTypes[0]
  );

  useEffect(() => {
    localStorage.setItem("taskType", taskType);

    // Notify Chrome extension of updated task type
    window.postMessage({ command: "setTaskType", taskType }, "*");
  }, [taskType]);

  // ---------------------------
  // 3. POMODORO TIMER
  // ---------------------------
  const DEFAULT_WORK = 25 * 60;   // 25 min
  const DEFAULT_BREAK = 5 * 60;   // 5 min

  const [secondsLeft, setSecondsLeft] = useState(
    typeof window !== "undefined"
      ? Number(localStorage.getItem("secondsLeft") || DEFAULT_WORK)
      : DEFAULT_WORK
  );

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isBreak, setIsBreak] = useState<boolean>(
    typeof window !== "undefined"
      ? localStorage.getItem("isBreak") === "true"
      : false
  );

  // Store timer state
  useEffect(() => {
    localStorage.setItem("secondsLeft", String(secondsLeft));
    localStorage.setItem("isBreak", String(isBreak));
  }, [secondsLeft, isBreak]);

  // Timer loop
  useEffect(() => {
    if (!isRunning) return;

    // Notify extension to start logging
    window.postMessage({ command: "startFocus" }, "*");

    const interval = setInterval(() => {
      setSecondsLeft((sec) => {
        if (sec > 1) return sec - 1;
        const next = isBreak ? DEFAULT_WORK : DEFAULT_BREAK;
        setIsBreak(!isBreak);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isBreak]);

  // Notify extension to stop logging when paused
  useEffect(() => {
    if (!isRunning) {
      window.postMessage({ command: "stopFocus" }, "*");
    }
  }, [isRunning]);

  function formatTime(sec: number) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  function resetTimer() {
    setSecondsLeft(DEFAULT_WORK);
    setIsBreak(false);
    setIsRunning(false);

    // Stop logging when reset
    window.postMessage({ command: "stopFocus" }, "*");
  }

  // --------------------------------------------------------
  // UI STARTS HERE
  // --------------------------------------------------------
  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">🧘 Focus Dashboard</h1>

      {/* ----------------------------------------------------
           POMODORO TIMER
      ---------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">⏳ Pomodoro Timer</h2>

        <div className="text-center mb-4">
          <p className="text-5xl font-bold">{formatTime(secondsLeft)}</p>
          <p className="text-gray-500 mt-1">{isBreak ? "Break" : "Work Session"}</p>
        </div>

        {/* Controls */}
        <div className="flex gap-4 justify-center">
          {!isRunning ? (
            <button
              onClick={() => setIsRunning(true)}
              className="px-5 py-2 text-white bg-green-600 rounded-lg shadow"
            >
              ▶ Start
            </button>
          ) : (
            <button
              onClick={() => setIsRunning(false)}
              className="px-5 py-2 text-white bg-yellow-500 rounded-lg shadow"
            >
              ⏸ Pause
            </button>
          )}

          <button
            onClick={resetTimer}
            className="px-5 py-2 bg-gray-300 rounded-lg shadow"
          >
            ↺ Reset
          </button>
        </div>
      </section>

      {/* ----------------------------------------------------
           TASK TYPE SELECTION
      ---------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">📝 Task Type</h2>

        <div className="space-y-2">
          {taskTypes.map((t) => (
            <label key={t} className="flex items-center gap-2">
              <input
                type="radio"
                name="taskType"
                value={t}
                checked={taskType === t}
                onChange={() => setTaskType(t)}
              />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------
           ACTIVITY LOGS
      ---------------------------------------------------- */}
      <h2 className="text-xl font-semibold mb-3">📊 Activity Log</h2>

      {loading ? (
        <p>Loading...</p>
      ) : activities.length === 0 ? (
        <p>No activity yet.</p>
      ) : (
        <div className="space-y-4">
          {activities.slice(0, 20).map((a) => (
            <div key={a.id} className="bg-white p-4 rounded-xl shadow-md">
              <h3 className="font-semibold">{a.title ?? "(No title)"}</h3>
              <p className="text-gray-600 text-sm">{a.url ? new URL(a.url).hostname : ""}</p>
              <p className="mt-1 text-gray-700 whitespace-pre-wrap">{a.analysis}</p>
              <p className="mt-2 text-xs text-gray-400">{new Date(a.created_at).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}


