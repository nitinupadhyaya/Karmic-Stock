// app/focus-dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";

type ActivityRow = {
  id: number;
  user_id: string | null;
  event_type: string | null;
  url: string | null;
  title: string | null;
  analysis: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
};

export default function FocusDashboard() {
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
    const interval = setInterval(fetchActivities, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">🧘 Focus Dashboard (Live)</h1>

      <div className="flex justify-between items-center mb-4">
        <button
          onClick={async () => {
            const confirmClear = confirm("Are you sure you want to clear all activity?");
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

      {loading ? (
        <p>Loading activity...</p>
      ) : activities.length === 0 ? (
        <p>No activity yet.</p>
      ) : (
        <div className="space-y-4">
          {activities.map((a) => (
            <div key={a.id} className="bg-white shadow-md p-4 rounded-xl">
              <h3 className="font-semibold text-lg">{a.title ?? "(no title)"}</h3>
              <p className="text-sm text-gray-600 mb-1">{a.url ? new URL(a.url).hostname : "—"}</p>
              <p className="whitespace-pre-wrap text-gray-700">{a.analysis ?? ""}</p>
              <p className="text-xs text-gray-400 mt-2">{new Date(a.created_at).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}


