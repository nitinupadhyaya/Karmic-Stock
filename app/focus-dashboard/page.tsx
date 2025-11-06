"use client";

import { useState, useEffect } from "react";

type Activity = {
  title: string;
  url: string;
  analysis: string;
  time: string;
};

export default function FocusDashboard() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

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
    const interval = setInterval(fetchActivities, 8000); // auto-refresh every 8s
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">🧘 Focus Dashboard (Live)</h1>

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

