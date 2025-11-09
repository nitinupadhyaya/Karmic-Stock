"use client";

import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import type { Database } from "@/types/supabase";

// Types from Supabase
type BhaktiVerse = Database["public"]["Tables"]["bhaktiverses"]["Row"];
type UserVerseActivity = Database["public"]["Tables"]["user_verse_activity"]["Row"];

type VerseAction = "chant" | "distraction" | "view";

type ReflectionResponse = {
  insight: string;
  recommendedTrait: string | null;
  reason: string | null;
};

interface BhaktiComponentProps {
  verses: BhaktiVerse[];
  userId?: string | null;
}

export default function BhaktiComponent({ verses: initialVerses, userId }: BhaktiComponentProps) {
  const [verses, setVerses] = useState<BhaktiVerse[]>(initialVerses);
  const [selectedVerse, setSelectedVerse] = useState<BhaktiVerse | null>(null);
  const [chantCount, setChantCount] = useState(0);
  const [distractionCount, setDistractionCount] = useState(0);
  const [mood, setMood] = useState<string | null>(null);
  const [reflection, setReflection] = useState<string | null>(null);
  const [recommendedTrait, setRecommendedTrait] = useState<string | null>(null);
  const [reason, setReason] = useState<string | null>(null);
  const [progressData, setProgressData] = useState<Record<string, number>>({});
  const [searchTerm, setSearchTerm] = useState("");

  // 🪷 Fetch user progress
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

    // ✅ Type-safe
    const activityData = data as UserVerseActivity[];

    const counts: Record<string, number> = {};
    activityData.forEach((row) => {
      if (row.verse_id) {
        counts[row.verse_id] = (counts[row.verse_id] || 0) + 1;
      }
    });

    setProgressData(counts);
  }, [userId]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  // 🌿 Log verse actions
  const logAction = async (verseId: string, action: VerseAction) => {
    if (!userId) return;

    const { error } = await supabase.from("user_verse_activity").insert({
      user_id: userId,
      verse_id: verseId,
      action,
    });

    if (error) console.error("Error logging action:", error);
    else fetchProgress();
  };

  // 🌱 Handle actions
  const handleChant = (verse: BhaktiVerse) => {
    setSelectedVerse(verse);
    setChantCount((prev) => prev + 1);
    logAction(verse.id, "chant");
  };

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

  const handleMood = (emoji: string) => setMood(emoji);

  // 🔍 Filter verses by search
  const filteredVerses = verses.filter(
    (v) =>
      v.trait?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.verse_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.translation?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🪷 Load 3 default verses if none exist
  useEffect(() => {
    if (!verses.length) {
      async function loadDefaultVerses() {
        const { data } = await supabase
          .from("bhaktiverses")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(3);

        if (data) setVerses(data as BhaktiVerse[]);
      }
      loadDefaultVerses();
    }
  }, [verses]);

  return (
    <div className="space-y-6">
      {/* 🔍 Search bar */}
      <div className="flex items-center gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by trait, keyword, or verse..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 p-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* 💬 Verse list with Framer Motion */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredVerses.map((v) => (
            <motion.div
              key={v.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onClick={() => setSelectedVerse(v)}
              className={`p-4 border rounded-xl cursor-pointer transition-all duration-150 ${
                selectedVerse?.id === v.id
                  ? "border-green-600 bg-green-50"
                  : "hover:bg-green-100"
              }`}
            >
              <p className="font-semibold text-green-700">{v.verse_text}</p>
              {v.translation && <p className="text-gray-700 italic mt-1">{v.translation}</p>}
              {v.trait && <p className="text-sm text-gray-500 mt-1">Trait: {v.trait}</p>}
              <div className="mt-2 text-xs text-gray-400">
                Progress: {progressData[v.id] || 0} actions
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 🕉️ Active verse controls */}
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

          {/* 🌈 Mood feedback */}
          <div className="mt-3 flex gap-2 text-2xl">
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

          {/* 🧠 AI Reflection */}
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









