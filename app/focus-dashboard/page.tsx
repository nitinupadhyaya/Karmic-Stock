"use client";

import { useEffect, useState } from "react";

// Activity Row
type ActivityRow = {
  id: number;
  title: string | null;
  url: string | null;
  analysis: string | null;
  created_at: string;
  task_type: string | null;
};

export default function FocusDashboard() {
  // ---------------------------------------------------------
  // 1. ACTIVITIES
  // ---------------------------------------------------------
  const [activities, setActivities] = useState<ActivityRow[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchActivities() {
    try {
      const res = await fetch("/api/activities");
      const data = await res.json();
      if (data?.ok) {
        setActivities(data.activities || []);
      }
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

  // ---------------------------------------------------------
  // 2. TASK TYPE
  // ---------------------------------------------------------
  const taskTypes = [
    "Research – Exploration",
    "Research – Deep Dive",
    "Routine Work",
    "Study / Homework",
    "Writing / Notes",
    "Coding",
  ];

  const [taskType, setTaskType] = useState<string>(() => {
    if (typeof window === "undefined") return taskTypes[0];
    return localStorage.getItem("taskType") || taskTypes[0];
  });

  useEffect(() => {
    localStorage.setItem("taskType", taskType);

    // SAFELY send task type to extension
    if (typeof window !== "undefined") {
      window.postMessage({ command: "setTaskType", taskType }, "*");
    }
  }, [taskType]);

  // ---------------------------------------------------------
  // 3. POMODORO TIMER
  // ---------------------------------------------------------
  const DEFAULT_WORK = 25 * 60; // 25 min
  const DEFAULT_BREAK = 5 * 60; // 5 min

  const [secondsLeft, setSecondsLeft] = useState<number>(() => {
    if (typeof window === "undefined") return DEFAULT_WORK;
    return Number(localStorage.getItem("secondsLeft") || DEFAULT_WORK);
  });

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isBreak, setIsBreak] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("isBreak") === "true";
  });

  // persist timer state
  useEffect(() => {
    localStorage.setItem("secondsLeft", String(secondsLeft));
    localStorage.setItem("isBreak", String(isBreak));
  }, [secondsLeft, isBreak]);

  // auto-start logging when timer starts
  useEffect(() => {
    if (!isRunning) return;

    window.postMessage({ command: "startFocus" }, "*");

    const interval = setInterval(() => {
      setSecondsLeft((sec) => {
        if (sec > 1) return sec - 1;

        // Switch session
        const next = isBreak ? DEFAULT_WORK : DEFAULT_BREAK;
        setIsBreak(!isBreak);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isBreak]);

  // stop logging whenever timer pauses
  useEffect(() => {
    if (!isRunning) {
      window.postMessage({ command: "stopFocus" }, "*");
    }
  }, [isRunning]);

  function resetTimer() {
    setSecondsLeft(DEFAULT_WORK);
    setIsBreak(false);
    setIsRunning(false);

    window.postMessage({ command: "stopFocus" }, "*");
  }

  function formatTime(sec: number) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  // ---------------------------------------------------------
  // UI
  // ---------------------------------------------------------
  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">🧘 Focus Dashboard</h1>

      {/* TIMER */}
      <section className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">⏳ Pomodoro Timer</h2>

        <div className="text-center mb-4">
          <p className="text-5xl font-bold">{formatTime(secondsLeft)}</p>
          <p className="text-gray-500 mt-1">
            {isBreak ? "Break" : "Work Session"}
          </p>
        </div>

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

      {/* TASK TYPE */}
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

      {/* ACTIVITY LOG */}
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
              <p className="text-gray-600 text-sm">
                {a.url ? new URL(a.url).hostname : ""}
              </p>
              <p className="mt-1 text-gray-700 whitespace-pre-wrap">
                {a.analysis}
              </p>
              <p className="text-sm font-medium text-green-600">
                {a.task_type || "Unspecified"}
              </p>
              <p className="mt-2 text-xs text-gray-400">
                {new Date(a.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}


