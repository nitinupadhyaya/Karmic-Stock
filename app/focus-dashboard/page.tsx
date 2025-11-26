"use client";

import { useState, useEffect, useRef } from "react";

type Activity = {
  title: string;
  url: string;
  analysis: string;
  time: string;
};

export default function FocusDashboard() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  // ----------------------
  // Pomodoro state
  // ----------------------
  const FOCUS_DURATION = 25 * 60; // 25 minutes
  const BREAK_DURATION = 5 * 60; // 5 minutes

  const [timer, setTimer] = useState<number>(FOCUS_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [onBreak, setOnBreak] = useState(false);

  const intervalRef = useRef<NodeJS.Timer | null>(null);

  // ----------------------
  // Fetch activities
  // ----------------------
  async function fetchActivities() {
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

  useEffect(() => {
    fetchActivities();
    const interval = setInterval(fetchActivities, 8000);
    return () => clearInterval(interval);
  }, []);

  // ----------------------
  // Timer logic
  // ----------------------
  const startTimer = () => {
    if (isRunning) return;
    setIsRunning(true);

    // If running inside a Chrome extension, notify background
    if (typeof chrome !== "undefined" && chrome.runtime) {
      chrome.runtime.sendMessage({ command: "startPomodoro" });
    }

    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setIsRunning(false);
          setOnBreak(!onBreak);
          setTimer(!onBreak ? BREAK_DURATION : FOCUS_DURATION);

          // Optional: show browser notification
          if (typeof Notification !== "undefined" && Notification.permission === "granted") {
            new Notification(!onBreak ? "Break time!" : "Back to Focus!", {
              body: !onBreak ? "Take a 5-min break" : "Start next Pomodoro session",
            });
          }

          return !onBreak ? BREAK_DURATION : FOCUS_DURATION;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    setIsRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">🧘 Focus Dashboard (Live)</h1>

      {/* Pomodoro Timer */}
      <div className="mb-6 bg-white shadow-md p-4 rounded-xl text-center">
        <h2 className="text-lg font-semibold mb-2">
          {onBreak ? "Break Time 🛌" : "Focus Time 🎯"}
        </h2>
        <div className="text-3xl font-mono mb-4">{formatTime(timer)}</div>
        <div className="flex justify-center gap-4">
          {!isRunning ? (
            <button
              onClick={startTimer}
              className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600"
            >
              {onBreak ? "Start Focus" : "Start Timer"}
            </button>
          ) : (
            <button
              onClick={stopTimer}
              className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
            >
              Stop
            </button>
          )}
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex justify-between items-center mb-4 gap-2">
        <button
          onClick={async () => {
            const confirmClear = confirm(
              "Are you sure you want to clear all activity?"
            );
            if (!confirmClear) return;

            await fetch("/api/activities", { method: "DELETE" });
            setActivities([]);
          }}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
        >
          🧹 Clear Activity Log
        </button>

        <button
          onClick={fetchActivities}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Activity log */}
      {loading ? (
        <p>Loading activity...</p>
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

