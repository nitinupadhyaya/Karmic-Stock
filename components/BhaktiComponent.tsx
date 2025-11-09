"use client";

import React, { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";

type BhaktiVerse = {
  id: string;
  verse_text: string;
  translation: string | null;
  interpretation: string | null;
  trait: string | null;
  source: string | null;
  chapter: string | null;
  verse_number: string | null;
  audio_url: string | null;
  tags: string[] | null;
  created_at: string | null;
};

type VerseAction = "chant" | "distraction" | "view";

type ReflectionResponse = {
  insight: string;
  recommendedTrait: string | null;
  reason: string | null;
};

export default function BhaktiComponent() {
  const [verses, setVerses] = useState<BhaktiVerse[]>([]);
  const [selectedVerse, setSelectedVerse] = useState<BhaktiVerse | null>(null);
  const [chantCount, setChantCount] = useState(0);
  const [distractionCount, setDistractionCount] = useState(0);
  const [mood, setMood] = useState<string | null>(null);
  const [reflection, setReflection] = useState<string | null>(null);
  const [recommendedTrait, setRecommendedTrait] = useState<string | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const [progressData, setProgressData] = useState<Record<string, number>>({});
  const [userId, setUserId] = useState<string | null>(null);

  // 🧘 Fetch current user
  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUserId(data?.user?.id ?? null);
    };
    fetchUser();
  }, []);

  // 🌿 Fetch verses from Supabase
  const fetchVerses = useCallback(async () => {
    const { data, error } = await supabase.from("bhaktiverses").select("*");
    if (error) console.error("Error fetching verses:", error);
    else setVerses(data || []);
  }, []);

  useEffect(() => {
    fetchVerses();
  }, [fetchVerses]);

  // 📈 Fetch user progress
  const fetchProgress = useCallback(async () => {
    if (!userId) return;
    const { data, error } = await supabase
      .from("user_verse_activity")
      .select("action, verse_id")
      .eq("user_id", userId);
    if (error) {
      console.error("Error fetching progress:", error);
      return;
    }

    const counts: Record<string, number> = {};
    (data || []).forEach((row: { verse_id: string }) => {
      counts[row.verse_id] = (counts[row.verse_id] || 0) + 1;
    });
    setProgressData(counts);
  }, [userId]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  // 🪶 Log verse action
  const logAction = async (verseId: string, action: VerseAction) => {
    if (!userId) return;
    const { error } = await supabase
      .from("user_verse_activity")
      .insert({ user_id: userId, verse_id: verseId, action });
    if (error) console.error("Error logging action:", error);
    else fetchProgress();
  };

  // 🙏 Chant button
  const handleChant = (verse: BhaktiVerse) => {
    setSelectedVerse(verse);
    setChantCount((prev) => prev + 1);
    logAction(verse.id, "chant");
  };

  // 💭 Distraction button
  const handleDistraction = (verse: BhaktiVerse) => {
    setSelectedVerse(verse);
    setDistractionCount((prev) => prev + 1);
    logAction(verse.id, "distraction");
  };

  // 🌸 AI reflection
  const handleReflect = async () => {
    if (!selectedVerse) return;
    const res = await fetch("/api/bhakti/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        verse: selectedVerse.verse_text,
        chantCount,
        distractionCount,
        mood,
      }),
    });

    if (!res.ok) {
      setReflection("⚠️ Could not generate reflection. Try again later.");
      return;
    }

    const data: ReflectionResponse = await res.json();
    setReflection(data.insight);
    setRecommendedTrait(data.recommendedTrait);
    setReason(data.reason);
  };

  // 😌 Mood selection
  const handleMood = (emoji: string) => {
    setMood(emoji);
  };

  return (
    <div className="space-y-8">
      {/* 📜 Verse list */}
      <div className="space-y-4">
        {verses.map((v) => (
          <div
            key={v.id}
            onClick={() => setSelectedVerse(v)}
            className={`p-4 border rounded-xl cursor-pointer transition ${
              selectedVerse?.id === v.id
                ? "border-green-600 bg-green-50"
                : "hover:bg-green-100"
            }`}
            title="Click to start chanting"
          >
            <p className="font-semibold text-green-700">{v.verse_text}</p>
            {v.translation && (
              <p className="text-gray-700 italic mt-1">{v.translation}</p>
            )}
            {v.trait && (
              <p className="text-sm text-gray-500 mt-1">Trait: {v.trait}</p>
            )}
            <div className="mt-2 text-xs text-gray-400">
              Progress: {progressData[v.id] || 0} actions
            </div>
          </div>
        ))}
      </div>

      {/* 🕉️ Chant section */}
      {selectedVerse && (
        <div className="p-4 border-t space-y-4 bg-white rounded-xl shadow-md">
          <h2 className="text-lg font-semibold text-green-800">
            {selectedVerse.trait || "Current Verse"}
          </h2>
          <p>{selectedVerse.verse_text}</p>

          <div className="flex gap-3 mt-3">
            <Button
              onClick={() => handleChant(selectedVerse)}
              className="bg-green-600 text-white hover:bg-green-700"
            >
              🙏 Chant
            </Button>
            <Button
              onClick={() => handleDistraction(selectedVerse)}
              className="bg-red-500 text-white hover:bg-red-600"
            >
              💭 Distraction
            </Button>
            <Button
              onClick={handleReflect}
              className="bg-blue-500 text-white hover:bg-blue-600"
            >
              🪷 Reflect
            </Button>
          </div>

          {/* 🌈 Mood buttons */}
          <div className="mt-3 flex gap-3 text-2xl">
            {["😊", "😐", "😔", "🙏"].map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleMood(emoji)}
                className={`transition ${
                  mood === emoji ? "scale-110" : "opacity-70 hover:opacity-100"
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* 🧠 Reflection output */}
          {reflection && (
            <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-green-800 whitespace-pre-line">{reflection}</p>
              {recommendedTrait && (
                <p className="mt-2 text-sm text-gray-600">
                  🔮 Suggested next focus:{" "}
                  <b className="text-green-700">{recommendedTrait}</b>
                  <br />
                  {reason}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}






