"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type BhaktiVerse = {
  id: string;
  trait: string;
  verse_text: string;
  translation?: string;
  interpretation?: string;
  source?: string;
  chapter?: string;
  audio_url?: string;
};

type UserMood = "😊" | "😐" | "😢" | "🙏";

export default function BhaktiComponent() {
  const [verses, setVerses] = useState<BhaktiVerse[]>([]);
  const [selectedVerse, setSelectedVerse] = useState<BhaktiVerse | null>(null);
  const [chantCount, setChantCount] = useState(0);
  const [distractionCount, setDistractionCount] = useState(0);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [progressData, setProgressData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [userMood, setUserMood] = useState<UserMood | null>(null);

  // 🧭 Get current user
  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (!error && data?.user) setUser(data.user);
    };
    fetchUser();
  }, []);

  // 📜 Fetch initial verses
  useEffect(() => {
    fetchVerses();
    fetchProgress();
  }, [user]);

  const fetchVerses = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("bhaktiverses").select("*").limit(5);
    if (error) console.error("Error fetching verses:", error);
    else setVerses(data || []);
    setLoading(false);
  };

  // 📈 Fetch user progress
  const fetchProgress = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("user_verse_activity")
      .select("created_at, action")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });

    if (error) console.error(error);
    else {
      const summary = data.reduce((acc: any, curr: any) => {
        const day = new Date(curr.created_at).toLocaleDateString();
        if (!acc[day]) acc[day] = { date: day, chant: 0, distraction: 0 };
        if (curr.action === "chant") acc[day].chant++;
        if (curr.action === "distraction") acc[day].distraction++;
        return acc;
      }, {});
      setProgressData(Object.values(summary));
    }
  };

  // 🪷 Log actions to Supabase
  const logAction = async (action: "view" | "chant" | "distraction" | "mood") => {
    if (!user || !selectedVerse) return;
    const { error } = await supabase.from("user_verse_activity").insert([
      { user_id: user.id, verse_id: selectedVerse.id, action },
    ]);
    if (error) console.error("Error logging action:", error);
  };

  // 🧘 Verse selection
  const handleSelectVerse = async (verse: BhaktiVerse) => {
    setSelectedVerse(verse);
    setChantCount(0);
    setDistractionCount(0);
    setAiInsight(null);
    await logAction("view");
  };

  const handleChant = async () => {
    setChantCount((c) => c + 1);
    await logAction("chant");
    fetchProgress();
  };

  const handleDistraction = async () => {
    setDistractionCount((d) => d + 1);
    await logAction("distraction");
    fetchProgress();
  };

  const handleMood = async (m: UserMood) => {
    setUserMood(m);
    await logAction("mood");
  };

  // 💫 AI reflection insight
  const handleReflect = async () => {
    if (!selectedVerse) return;
    const res = await fetch("/api/bhakti/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        verse: selectedVerse.verse_text,
        chantCount,
        distractionCount,
        mood: userMood,
      }),
    });

    const data = await res.json();
    setAiInsight(data.insight || "✨ Reflection unavailable.");
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-green-700 text-center">
        🌸 Computational Bhakti Loop
      </h2>

      {/* 🔮 Verse Selection */}
      <div className="grid gap-4">
        {verses.map((v) => (
          <div
            key={v.id}
            onClick={() => handleSelectVerse(v)}
            className={`p-4 rounded-xl shadow-md cursor-pointer transition-all relative ${
              selectedVerse?.id === v.id
                ? "bg-green-100 border-2 border-green-500"
                : "bg-white hover:bg-green-50 hover:shadow-lg"
            }`}
          >
            <p className="text-lg font-semibold text-green-800">{v.verse_text}</p>
            {v.translation && (
              <p className="text-gray-700 mt-1 italic">{v.translation}</p>
            )}

            {/* ✨ Hover hint */}
            <span className="absolute top-2 right-3 text-xs text-gray-500">
              Click to start chanting →
            </span>
          </div>
        ))}
      </div>

      {/* 🕉️ Chant/Reflect */}
      {selectedVerse && (
        <Card className="p-6 bg-white shadow-lg border border-green-100">
          <CardContent className="space-y-4 text-center">
            <h3 className="text-xl font-bold text-green-700">🕉️ Chant Practice</h3>
            <p className="font-medium">{selectedVerse.verse_text}</p>

            <div className="flex justify-center gap-4 mt-3">
              <Button onClick={handleChant} className="bg-green-600 hover:bg-green-700">
                Chant ({chantCount})
              </Button>
              <Button
                onClick={handleDistraction}
                className="bg-red-500 hover:bg-red-600"
              >
                Distraction ({distractionCount})
              </Button>
              <Button onClick={handleReflect} variant="outline">
                Reflect
              </Button>
            </div>

            {/* 🌼 Mood reflection */}
            <div className="flex justify-center gap-4 mt-4">
              {(["😊", "😐", "😢", "🙏"] as UserMood[]).map((m) => (
                <button
                  key={m}
                  onClick={() => handleMood(m)}
                  className={`text-3xl transition ${
                    userMood === m ? "scale-110" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            {aiInsight && (
              <div className="p-4 bg-green-50 rounded-lg border border-green-200 mt-4">
                <p className="font-semibold text-green-700">🪷 AI Reflection:</p>
                <p>{aiInsight}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* 📊 Progress Dashboard */}
      {progressData.length > 0 && (
        <Card className="p-6 mt-6">
          <CardContent>
            <h3 className="text-xl font-bold text-green-700 text-center mb-4">
              📈 Your Progress
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={progressData}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="chant" fill="#16a34a" name="Chants" />
                <Bar dataKey="distraction" fill="#dc2626" name="Distractions" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
}




