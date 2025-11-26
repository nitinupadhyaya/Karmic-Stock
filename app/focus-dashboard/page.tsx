"use client";

import { useState, useEffect } from "react";

type Activity = {
  title: string;
  url: string;
  analysis: string;
  time: string;
};

// Tell TypeScript that `window.chrome` may exist
declare global {
  interface Window {
    chrome?: any;
  }
}

export default function FocusDashboard() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch activities from your API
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
    const interval = setInterval(fetchActivities, 8000); // refresh every 8s
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">🧘 Focus Dashboard (Live)</h1>

      <div className="flex flex-wrap gap-2 mb-4">
        {/* Clear Activity Log */}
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

        {/* Start Pomodoro (Chrome Extension only) */}
        <button
          onClick={() => {
            if (typeof window !== "undefined" && window.chrome?.runtime) {
              window.chrome.runtime.sendMessage({ command: "startPomodoro" });
            } else {
              alert(
                "Pomodoro can only be started inside the Chrome extension."
              );
            }
          }}
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600"
        >
          Start Pomodoro
        </button>

        {/* Manual refresh */}
        <button
          onClick={fetchActivities}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
        >
          🔄 Refresh
        </button>
      </div>

      {loading ? (
        <p>Loading activity...</p>
      ) : activities.length === 0 ? (
        <p>No activity yet.</p>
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

