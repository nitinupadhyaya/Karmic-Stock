"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import EmotionalIndex from "./components/EmotionalIndex";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// helper for coloring by balance
const getBalanceColor = (balance: number) => {
  if (balance > 5) return "#10b981"; // emerald-500
  if (balance > 0) return "#6ee7b7"; // light green
  if (balance === 0) return "#d1d5db"; // neutral gray
  if (balance < 0 && balance > -5) return "#fca5a5"; // light red
  return "#ef4444"; // strong red
};

// fallback distinct pastel palette
const pastelColors = [
  "#A7F3D0", "#BFDBFE", "#FDE68A", "#FCA5A5", "#C4B5FD",
  "#FDBA74", "#6EE7B7", "#93C5FD", "#FBCFE8", "#F9A8D4"
];

interface Relationship {
  id: number;
  user_id: string;
  name: string;
  type: "Self" | "Other" | "Divine";
  credits: number;
  debits: number;
}

interface RelationshipLog {
  id: number;
  user_id: string;
  relationship_id: number;
  delta_credits: number;
  delta_debits: number;
  note: string;
  created_at: string;
}

interface MoodLog {
  id: string;
  mood: string;
  created_at: string;
}

interface PlannerTask {
  id: string;
  text: string;
  done: boolean;
  created_at: string;
}

export default function Dashboard() {
  const [isClient, setIsClient] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [baselineSet, setBaselineSet] = useState(false);
  const [baselineScore, setBaselineScore] = useState<number>(50);
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [relationshipLogs, setRelationshipLogs] = useState<RelationshipLog[]>([]);
  const [newRelName, setNewRelName] = useState("");
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]);
  const [tasks, setTasks] = useState<PlannerTask[]>([]);
  const [newTask, setNewTask] = useState("");
  const [suggestedAction, setSuggestedAction] = useState<string>("Meditation");

  interface PortfolioEntry {
    name: string;
    value: number;
    balance: number;
  }

  const portfolioData: PortfolioEntry[] = relationships.map((rel) => ({
    name: rel.name,
    value: rel.credits + rel.debits, // time invested
    balance: rel.credits - rel.debits,
  }));

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        window.location.href = "/auth";
        return;
      }
      setUser(session.user);
      await loadUserData(session.user.id);
    }
    loadUser();
  }, []);

  const loadUserData = async (userId: string) => {
    const { data: profileData } = await supabase
      .from("profiles")
      .select("baseline_score")
      .eq("id", userId)
      .maybeSingle();

    if (!profileData) {
      const { data: newProfile } = await supabase
        .from("profiles")
        .insert([{ id: userId, baseline_score: 50 }])
        .select()
        .single();
      if (newProfile) {
        setBaselineScore(newProfile.baseline_score);
        setBaselineSet(true);
      }
    } else {
      setBaselineScore(profileData.baseline_score ?? 50);
      setBaselineSet(true);
    }

    const { data: relData } = await supabase
      .from("relationships")
      .select("*")
      .eq("user_id", userId);
    if (relData) setRelationships(relData);

    const { data: moods } = await supabase
      .from("mood_logs")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });
    if (moods) setMoodLogs(moods);

    const { data: planner } = await supabase
      .from("planner_tasks")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });
    if (planner) setTasks(planner);

    const { data: logs } = await supabase
      .from("relationship_logs")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(5);
    if (logs) setRelationshipLogs(logs);
  };

  const handleBaselineSubmit = async () => {
    if (!user) return;
    await supabase
      .from("profiles")
      .upsert({ id: user.id, baseline_score: baselineScore }, { onConflict: "id" });
    setBaselineSet(true);
  };

  const handleAddRelationship = async () => {
    if (!newRelName || !user) return;
    const { data } = await supabase
      .from("relationships")
      .insert([{ user_id: user.id, name: newRelName, type: "Other", credits: 0, debits: 0 }])
      .select()
      .single();
    if (data) {
      setRelationships([...relationships, data]);
      setNewRelName("");
    }
  };

  const updateRelationship = async (
    relId: number,
    deltaCredits: number,
    deltaDebits: number,
    note: string = ""
  ) => {
    const rel = relationships.find((r) => r.id === relId);
    if (!rel || !user) return;

    const { data: updatedRel, error: updateError } = await supabase
      .from("relationships")
      .update({
        credits: rel.credits + deltaCredits,
        debits: rel.debits + deltaDebits,
      })
      .eq("id", relId)
      .select()
      .single();

    if (updateError) {
      console.error("Error updating relationship:", updateError.message);
      return;
    }

    if (updatedRel) {
      setRelationships(
        relationships.map((r) => (r.id === relId ? (updatedRel as Relationship) : r))
      );

      const { data: logData, error: logError } = await supabase
        .from("relationship_logs")
        .insert([
          {
            user_id: user.id,
            relationship_id: relId,
            delta_credits: deltaCredits,
            delta_debits: deltaDebits,
            note,
          },
        ])
        .select()
        .single();

      if (logError) {
        console.error("Error logging relationship interaction:", logError.message);
      } else if (logData) {
        setRelationshipLogs([logData, ...relationshipLogs].slice(0, 5));
      }
    }
  };

  const moodWeights: Record<string, number> = {
    "😃": 10,
    "🙂": 5,
    "😐": 0,
    "😔": -5,
    "😭": -10,
  };

  const logMood = async (mood: string) => {
    if (!user) return;
    const { data, error } = await supabase
      .from("mood_logs")
      .insert([{ user_id: user.id, mood }])
      .select()
      .single();

    if (error) {
      console.error("Error logging mood:", error.message);
      return;
    }
    if (data) {
      setMoodLogs([...moodLogs, data]);
      if (relationships.length > 0) {
        updateRelationship(relationships[0].id, moodWeights[mood], 0, `Mood check-in: ${mood}`);
      }
    }
  };

  const addTask = async () => {
    if (!newTask || !user) return;
    const { data } = await supabase
      .from("planner_tasks")
      .insert([{ user_id: user.id, text: newTask, done: false }])
      .select()
      .single();
    if (data) {
      setTasks([...tasks, data]);
      setNewTask("");
    }
  };

  const toggleTask = async (taskId: string, current: boolean) => {
    if (!user) return;
    const { data } = await supabase
      .from("planner_tasks")
      .update({ done: !current })
      .eq("id", taskId)
      .select()
      .single();
    if (data) {
      setTasks(tasks.map((t) => (t.id === taskId ? (data as PlannerTask) : t)));
      if (!current && relationships.length > 0) {
        updateRelationship(relationships[0].id, 2, 0, "Completed a task");
      }
    }
  };

  const totalEmotionalIndex =
    baselineScore + relationships.reduce((sum, r) => sum + r.credits - r.debits, 0);

  const getUsernameFromEmail = (email: string) => (email ? email.split("@")[0] : "");

  // chartData with cumulative running total
  let runningTotal = baselineScore;
  const chartData = moodLogs.map((m) => {
    const score = moodWeights[m.mood] ?? 0;
    runningTotal += score;
    return {
      time: new Date(m.created_at).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      score,
      cumulative: runningTotal,
    };
  });

  if (!isClient) return null;

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <h1 className="text-3xl font-bold text-center text-slate-800 mb-10">
        Welcome, {getUsernameFromEmail(user?.email)}
      </h1>

      {/* ... baseline ... */}

      {baselineSet && (
        <section className="mb-10">
          <EmotionalIndex score={totalEmotionalIndex} />
        </section>
      )}

      {/* Mood Check-in */}
      <section className="mb-10 bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
        <h2 className="text-xl font-semibold mb-4 text-slate-700">Mood Check-in</h2>
        <div className="flex justify-center gap-4">
          {["😃", "🙂", "😐", "😔", "😭"].map((m, i) => (
            <button
              key={i}
              className="text-3xl hover:scale-110 transition"
              onClick={() => logMood(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </section>

      {/* Emotional Portfolio Chart */}
      <section className="mb-10 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold mb-4 text-center text-slate-700">
          Emotional Portfolio
        </h2>
        <div className="w-full h-96">
          <ResponsiveContainer>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#475569" />
              <YAxis stroke="#475569" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="score" stroke="#0d9488" strokeWidth={2} />
              <Line type="monotone" dataKey="cumulative" stroke="#f43f5e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Relationships */}
            <section className="mb-10 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-semibold mb-4 text-slate-700">Relationships</h2>
              <ul className="mb-4">
                {relationships.map((rel: Relationship) => (
                  <li
                    key={rel.id}
                    className="flex justify-between items-center py-3 border-b border-slate-100"
                  >
                    <div>
                      <span className="text-slate-800 font-medium">{rel.name}</span>
                      <span className="ml-3 text-sm text-slate-500">
                        {rel.credits - rel.debits} pts
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={async () => {
                          const note = prompt("Add a short note about this interaction:") || "";
                          await updateRelationship(rel.id, 1, 0, note);
                        }}
                        className="bg-emerald-500 text-white text-sm px-3 py-1 rounded-lg hover:bg-emerald-600"
                      >
                        + Credit
                      </Button>
      
                      <Button
                        onClick={async () => {
                          const note = prompt("Add a short note about this interaction:") || "";
                          await updateRelationship(rel.id, 0, 1, note);
                        }}
                        className="bg-rose-500 text-white text-sm px-3 py-1 rounded-lg hover:bg-rose-600"
                      >
                        – Debit
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
      
              {/* Add new relationship */}
              <div className="flex">
                <input
                  type="text"
                  value={newRelName}
                  onChange={(e) => setNewRelName(e.target.value)}
                  placeholder="Add a new relationship..."
                  className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:ring-2 focus:ring-emerald-400"
                />
                <Button
                  onClick={handleAddRelationship}
                  className="ml-2 bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  Add
                </Button>
              </div>
            </section>

      {/* Relationship Portfolio */}
      <section className="mb-10 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-semibold mb-6 text-center text-slate-700">
          Relationship Portfolio
        </h2>
        <div className="flex justify-center">
          <PieChart width={400} height={300}>
            <Pie
              data={portfolioData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {portfolioData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={pastelColors[index % pastelColors.length]}
                  stroke={getBalanceColor(entry.balance)}
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>
      </section>

      {/* Recent Relationship Logs */}
      <section className="mb-10 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold mb-4 text-slate-700">
          Recent Relationship Logs
        </h2>
        <ul className="divide-y divide-slate-100">
          {relationshipLogs.map((log) => {
            const rel = relationships.find((r) => r.id === log.relationship_id);
            return (
              <li key={log.id} className="py-3">
                <p className="text-slate-800">
                  <span className="font-semibold">{rel?.name || "Unknown"}</span>:{" "}
                  {log.delta_credits > 0 && `+${log.delta_credits} credit`}
                  {log.delta_debits > 0 && ` –${log.delta_debits} debit`}
                </p>
                {log.note && <p className="text-sm text-slate-500 italic">“{log.note}”</p>}
                <p className="text-xs text-slate-400">
                  {new Date(log.created_at).toLocaleString()}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Daily Planner */}
      <section className="mb-10 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-semibold mb-4 text-slate-700">Daily Planner</h2>
        <ul className="mb-3">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-center mb-2">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id, task.done)}
                className="mr-2 accent-emerald-600"
              />
              <span className={task.done ? "line-through text-slate-400" : "text-slate-700"}>
                {task.text}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a task..."
            className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:ring-2 focus:ring-emerald-400"
          />
          <Button onClick={addTask} className="ml-2 bg-emerald-600 text-white hover:bg-emerald-700">
            Add
          </Button>
        </div>
      </section>
      
      {/* Suggestion Box with blog link */}
      <section className="mb-10 bg-gradient-to-r from-emerald-100 to-teal-100 p-6 rounded-xl shadow-inner border border-emerald-200 text-center">
        <h2 className="text-xl font-semibold mb-2 text-emerald-900">Suggestion for You</h2>
        <a
          href={`/blog/${suggestedAction.toLowerCase()}`}
          className="text-emerald-700 hover:underline font-medium"
        >
          {suggestedAction}
        </a>
      </section>
    </div>
  );
}
