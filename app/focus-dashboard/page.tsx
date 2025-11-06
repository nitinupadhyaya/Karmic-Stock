"use client";

import { useState, useEffect } from "react";

export default function FocusDashboard() {
  const [analysis, setAnalysis] = useState("");
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    async function fetchAnalysis() {
      console.log("[FocusDashboard] Fetching analysis...");
      setLogs((prev) => [...prev, "Fetching analysis..."]);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          //body: JSON.stringify({ text: "Testing beta dashboard connection" }),
          body: JSON.stringify({
          title: "Live - YouTube",
          url: "https://www.youtube.com/feed/you",
          }),
        });

        const data = await res.json();
        console.log("[FocusDashboard] Response:", data);
        setLogs((prev) => [...prev, "Received response from Node server"]);
        setAnalysis(data.analysis);
      } catch (err) {
        console.error("[FocusDashboard] Error:", err);
        setLogs((prev) => [...prev, `Error: ${err}`]);
      }
    }

    fetchAnalysis();
  }, []);

  return (
    <main className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">🧘 Focus Dashboard (Beta)</h1>

      <section className="bg-white p-4 rounded-xl shadow-md mb-4">
        <h2 className="font-semibold text-lg mb-2">Server Response:</h2>
        <p className="text-gray-700 whitespace-pre-wrap">
          {analysis || "Waiting for server response..."}
        </p>
      </section>

      <section className="bg-black text-green-400 p-4 rounded-xl font-mono text-sm">
        <h2 className="text-white font-semibold mb-2">Live Logs:</h2>
        {logs.map((log, i) => (
          <p key={i}>{log}</p>
        ))}
      </section>
    </main>
  );
}
