"use client";

import { useState, useEffect } from "react";

//
// -----------------------------
//  Type Definitions
// -----------------------------
//

export type Activity = {
  title: string;
  url: string;
  analysis: string;
  time: string;
};

type ChromeRuntime = {
  sendMessage: (msg: Record<string, unknown>) => void;
};

type ChromeAPI = {
  runtime?: ChromeRuntime;
};

declare global {
  interface Window {
    chrome?: ChromeAPI;
  }
}

//
// -----------------------------
//  Focus Dashboard Component
// -----------------------------
//

export default function FocusDashboard() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [workMinutes, setWorkMinutes] = useState<number>(25);
  const [breakMinutes, setBreakMinutes] = useState<number>(5);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [mode, setMode] = useState<"idle" | "work" | "break">("idle");

  //
  //  Fetch activity logs from backend
  //
  async function fetchActivities(): Promise<void> {
    try {
      const res = await fetch("/api/activities");
      const data: { activities?: Activity[] } = await res.json();
      setActivities(data.activities ?? []);
    } catch (err) {
      console.error("Error fetching activities:", err);
    } finally {
      setLoading(false);
    }
  }

  //
  //  Timer logic
  //
  useEffect(() => {
    if (secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft]);

  //
  //  Auto-refresh activity logs
  //
  useEffect(() => {
    fetchActivities();
    const interval = setInterval(fetchActivities, 8000);
    return () => clearInterval(interval);
  }, []);

  //
  //  Start Pomodoro (Dashboard)
  //
  const startPomodoro = (): void => {
    setMode("work");
    setSecondsLeft(workMinutes * 60);

    // Safe chrome extension bridge (no `any`)
    if (window.chrome?.runtime) {
      window.chrome.runtime.sendMessage({
        command: "startPomodoro",
        duration: workMinutes,
      });
    }
  };

  //
  //  Clear Logs
  //
  const clearLogs = async (): Promise<void> => {
    const ok = confirm("Clear all activity logs?");
    if (!ok) return;

    await fetch("/api/activities", { method: "DELETE" });
    setActivities([]);
  };

  //
  //  UI
  //
  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">🧘 Focus Dashboard</h1>

      {/* Controls Row */}
      <div className="flex items-center gap-4 mb-6">

        {/* Clear button */}
        <button
          onClick={clearLogs}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
        >
          🧹 Clear Logs
        </button>

        {/* Start Pomodoro */}
        <button
          onClick={startPomodoro}
          className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
        >
          ▶ Start Pomodoro
        </button>

        {/* Manual refresh */}
        <button
          onClick={fetchActivities}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Timer UI */}
      <div className="bg-white rounded-xl p-4 shadow mb-6">
        <h2 className="font-semibold text-xl mb-2">⏱ Pomodoro Timer</h2>
        <p className="text-gray-700 mb-2">
          Mode: <b>{mode.toUpperCase()}</b>
        </p>

        <p className="text-3xl font-mono mb-4">
          {String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:
          {String(secondsLeft % 60).padStart(2, "0")}
        </p>

        <div className="flex gap-4">
          <div>
            <label className="text-sm font-medium">Work Minutes</label>
            <input
              type="number"
              min={1}
              value={workMinutes}
              onChange={(e) => setWorkMinutes(Number(e.target.value))}
              className="border rounded px-2 py-1 ml-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Break Minutes</label>
            <input
              type="number"
              min={1}
              value={breakMinutes}
              onChange={(e) => setBreakMinutes(Number(e.target.value))}
              className="border rounded px-2 py-1 ml-2"
            />
          </div>
        </div>
      </div>

      {/* Activity Logs */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="space-y-4">
          {activities.map((a, i) => (
            <div key={i} className="bg-white shadow-md p-4 rounded-xl">
              <h3 className="font-semibold text-lg">{a.title}</h3>
              <p className="text-sm text-gray-600 mb-1">
                {new URL(a.url).hostname}
              </p>
              <p className="whitespace-pre-wrap text-gray-700">{a.analysis}</p>
              <p className="text-xs text-gray-400 mt-2">
                {new Date(a.time).toLocaleTimeString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}


