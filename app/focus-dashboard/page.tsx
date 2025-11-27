"use client";

import { useEffect, useRef, useState } from "react";

type Activity = {
  title: string;
  url: string;
  analysis: string;
  time: string;
};

// minimal runtime typing (no `any`)
interface ChromeRuntime {
  sendMessage: (msg: any, cb?: (resp: any) => void) => void;
}

declare global {
  interface Window {
    chrome?: {
      runtime?: ChromeRuntime;
    };
  }
}

export default function FocusDashboard() {
  // activities
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  // timer config (seconds)
  const [focusSeconds, setFocusSeconds] = useState<number>(25 * 60);
  const [shortBreakSeconds, setShortBreakSeconds] = useState<number>(5 * 60);
  const [longBreakSeconds, setLongBreakSeconds] = useState<number>(15 * 60);
  const [cyclesBeforeLongBreak, setCyclesBeforeLongBreak] = useState<number>(4);

  // runtime state
  const [isRunning, setIsRunning] = useState(false);
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60);
  const [currentCycle, setCurrentCycle] = useState<number>(0);

  const tickRef = useRef<number | null>(null);

  // Load saved config from localStorage
  useEffect(() => {
    try {
      const cfg = localStorage.getItem("pomo_config_v1");
      if (cfg) {
        const parsed = JSON.parse(cfg);
        if (parsed.focusMinutes) setFocusSeconds(parsed.focusMinutes * 60);
        if (parsed.shortBreakMinutes) setShortBreakSeconds(parsed.shortBreakMinutes * 60);
        if (parsed.longBreakMinutes) setLongBreakSeconds(parsed.longBreakMinutes * 60);
        if (parsed.cyclesBeforeLongBreak) setCyclesBeforeLongBreak(parsed.cyclesBeforeLongBreak);
      }
    } catch (e) {
      console.warn("Failed to read stored config", e);
    }
  }, []);

  // Fetch activities periodically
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
    const poll = setInterval(fetchActivities, 8000);
    return () => clearInterval(poll);
  }, []);

  // Helper: save config
  function saveConfigToLocalStorage() {
    const cfg = {
      focusMinutes: Math.round(focusSeconds / 60),
      shortBreakMinutes: Math.round(shortBreakSeconds / 60),
      longBreakMinutes: Math.round(longBreakSeconds / 60),
      cyclesBeforeLongBreak,
    };
    localStorage.setItem("pomo_config_v1", JSON.stringify(cfg));
  }

  // Helper: ask extension background for state (if extension installed)
  function getExtensionState(callback: (state: any) => void) {
    if (typeof window !== "undefined" && window.chrome?.runtime?.sendMessage) {
      try {
        window.chrome.runtime.sendMessage({ command: "getPomoState" }, (resp: any) => {
          callback(resp);
        });
      } catch (e) {
        console.warn("chrome.runtime.sendMessage failed", e);
        callback(null);
      }
    } else {
      callback(null);
    }
  }

  // Start: attempt to start extension background if available, else run local timer
  function handleStart() {
    saveConfigToLocalStorage();

    if (typeof window !== "undefined" && window.chrome?.runtime?.sendMessage) {
      // ask extension to start with config (send seconds)
      window.chrome.runtime.sendMessage(
        {
          command: "startPomo",
          payload: {
            focusSeconds,
            shortBreakSeconds,
            longBreakSeconds,
            cyclesBeforeLongBreak,
          },
        },
        () => {
          // update UI from extension state
          getExtensionState((s) => {
            if (s) {
              setIsRunning(!!s.isRunning);
              setIsOnBreak(!!s.isOnBreak);
              setTimeLeft(Math.max(0, Math.round((s.endTimestamp - Date.now()) / 1000)));
              setCurrentCycle(s.currentCycle ?? 0);
            }
          });
        }
      );
      return;
    }

    // Fallback: run local timer in page
    startLocalPomo();
  }

  // Stop: tell extension or stop local
  function handleStop() {
    if (typeof window !== "undefined" && window.chrome?.runtime?.sendMessage) {
      window.chrome.runtime.sendMessage({ command: "stopPomo" }, () => {
        setIsRunning(false);
        setIsOnBreak(false);
      });
      return;
    }
    stopLocalPomo();
  }

  // LOCAL in-page timer implementation (fallback when extension not present)
  const localEndAtRef = useRef<number | null>(null);
  function startLocalPomo() {
    // If already running, ignore
    if (isRunning) return;

    setIsRunning(true);
    setIsOnBreak(false);
    setCurrentCycle(0);
    // set end timestamp:
    const endTs = Date.now() + focusSeconds * 1000;
    localEndAtRef.current = endTs;
    setTimeLeft(Math.round((endTs - Date.now()) / 1000));

    // tick every second
    tickRef.current = window.setInterval(() => {
      if (!localEndAtRef.current) return;
      const left = Math.round((localEndAtRef.current - Date.now()) / 1000);
      if (left <= 0) {
        // finished one cycle
        setCurrentCycle((c) => c + 1);
        // switch to break
        setIsOnBreak(true);
        setIsRunning(true);
        // choose long or short break
        const isLong = (currentCycle + 1) % cyclesBeforeLongBreak === 0;
        const breakSec = isLong ? longBreakSeconds : shortBreakSeconds;
        localEndAtRef.current = Date.now() + breakSec * 1000;
        setTimeLeft(breakSec);
        // notify
        try {
          if (typeof Notification !== "undefined" && Notification.permission === "granted") {
            new Notification("Pomodoro", { body: "Time for a short break" });
          }
        } catch {}
      } else {
        setTimeLeft(left);
      }
    }, 1000);
  }

  function stopLocalPomo() {
    if (tickRef.current) {
      clearInterval(tickRef.current);
      tickRef.current = null;
    }
    localEndAtRef.current = null;
    setIsRunning(false);
    setIsOnBreak(false);
    setTimeLeft(focusSeconds);
    setCurrentCycle(0);
  }

  // UI timer updater when extension handles timer:
  useEffect(() => {
    let poll: number | null = null;
    // If extension is present, poll its state every second for smooth UI
    if (typeof window !== "undefined" && window.chrome?.runtime?.sendMessage) {
      poll = window.setInterval(() => {
        getExtensionState((s) => {
          if (!s) return;
          setIsRunning(!!s.isRunning);
          setIsOnBreak(!!s.isOnBreak);
          setCurrentCycle(s.currentCycle ?? 0);
          const left = s.endTimestamp ? Math.max(0, Math.round((s.endTimestamp - Date.now()) / 1000)) : focusSeconds;
          setTimeLeft(left);
        });
      }, 1000);
    } else {
      // if local timer active, we already update timeLeft via setInterval
      setTimeLeft((prev) => prev || focusSeconds);
    }

    return () => {
      if (poll) clearInterval(poll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusSeconds]);

  // Format time
  const formatTime = (s: number) => {
    const mm = Math.floor(s / 60).toString().padStart(2, "0");
    const ss = (s % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
  };

  // Request notification permission once on mount (non-blocking)
  useEffect(() => {
    try {
      if (typeof Notification !== "undefined" && Notification.permission !== "granted") {
        Notification.requestPermission().catch(() => {});
      }
    } catch {}
  }, []);

  // Initialize UI timeLeft
  useEffect(() => {
    setTimeLeft(focusSeconds);
  }, [focusSeconds]);

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">🧘 Focus Dashboard (Live)</h1>

      {/* --- Pomodoro controls & config --- */}
      <section className="bg-white shadow p-4 rounded mb-6">
        <h2 className="font-semibold mb-2">Pomodoro Timer</h2>

        <div className="flex items-center gap-4 mb-3">
          <div className="text-4xl font-mono">{formatTime(timeLeft)}</div>

          <div>
            {!isRunning ? (
              <button
                onClick={handleStart}
                className="px-4 py-2 bg-green-500 text-white rounded"
              >
                Start
              </button>
            ) : (
              <button
                onClick={handleStop}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Stop
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <label>
            Focus (min)
            <input
              type="number"
              min={1}
              value={Math.round(focusSeconds / 60)}
              onChange={(e) => setFocusSeconds(Math.max(1, Number(e.target.value)) * 60)}
              className="ml-2 w-20"
            />
          </label>

          <label>
            Short Break (min)
            <input
              type="number"
              min={1}
              value={Math.round(shortBreakSeconds / 60)}
              onChange={(e) => setShortBreakSeconds(Math.max(1, Number(e.target.value)) * 60)}
              className="ml-2 w-20"
            />
          </label>

          <label>
            Long Break (min)
            <input
              type="number"
              min={5}
              value={Math.round(longBreakSeconds / 60)}
              onChange={(e) => setLongBreakSeconds(Math.max(5, Number(e.target.value)) * 60)}
              className="ml-2 w-20"
            />
          </label>

          <label>
            Cycles → Long Break
            <input
              type="number"
              min={1}
              value={cyclesBeforeLongBreak}
              onChange={(e) => setCyclesBeforeLongBreak(Math.max(1, Number(e.target.value)))}
              className="ml-2 w-20"
            />
          </label>
        </div>
        <div className="text-xs text-gray-600 mt-2">
          If you have the extension installed, the background will persist the timer and logging.
        </div>
      </section>

      {/* --- Task Type --- */}
      <section className="bg-white shadow p-4 rounded mb-6">
        <h3 className="font-semibold mb-2">Task Type</h3>
        <div className="grid gap-2 text-sm">
          <label>
            <input type="radio" name="task" defaultChecked /> Research — Exploration
          </label>
          <label>
            <input type="radio" name="task" /> Research — Deep Dive
          </label>
          <label>
            <input type="radio" name="task" /> Routine Office Work
          </label>
          <label>
            <input type="radio" name="task" /> Study / Homework
          </label>
          <label>
            <input type="radio" name="task" /> Writing / Notes
          </label>
          <label>
            <input type="radio" name="task" /> Coding
          </label>
        </div>
      </section>

      {/* --- Controls --- */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={async () => {
            const confirmClear = confirm("Clear activity log?");
            if (!confirmClear) return;
            await fetch("/api/activities", { method: "DELETE" });
            setActivities([]);
          }}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Clear Activity Log
        </button>

        <button
          onClick={fetchActivities}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Refresh
        </button>
      </div>

      {/* --- Activity list --- */}
      <section>
        <h3 className="font-semibold mb-2">Recent Activity</h3>
        {loading ? (
          <p>Loading…</p>
        ) : activities.length === 0 ? (
          <p>No activity yet.</p>
        ) : (
          <div className="space-y-3">
            {activities.slice(0, 20).map((a, i) => (
              <div key={i} className="bg-white p-3 rounded shadow-sm">
                <div className="text-sm font-medium">{a.title}</div>
                <div className="text-xs text-gray-500">{new URL(a.url).hostname}</div>
                <div className="text-sm mt-1 whitespace-pre-wrap">{a.analysis}</div>
                <div className="text-xs text-gray-400 mt-1">{new Date(a.time).toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}


