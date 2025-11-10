"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Database } from "@/types/supabase";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import BhaktiMap from "@/components/BhaktiMap";

// ✅ Explicit types from Supabase schema
type BhaktiVerse = Database["public"]["Tables"]["bhaktiverses"]["Row"];
type UserVerseActivity = Database["public"]["Tables"]["user_verse_activity"]["Row"];
type UserTraits = Database["public"]["Tables"]["user_traits"]["Row"];

interface BhaktiComponentProps {
  verses: BhaktiVerse[];
}

export default function BhaktiComponent({ verses }: BhaktiComponentProps) {
  const [chantCounts, setChantCounts] = useState<Record<string, number>>({});
  const [distractionCounts, setDistractionCounts] = useState<Record<string, number>>({});
  const [activeVerse, setActiveVerse] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredVerses, setFilteredVerses] = useState<BhaktiVerse[]>(verses);

  

  // 🔍 Intelligent Search
  useEffect(() => {
    const term = searchTerm.toLowerCase();
    setFilteredVerses(
      verses.filter(
        (v) =>
          v.verse_text?.toLowerCase().includes(term) ||
          v.translation?.toLowerCase().includes(term) ||
          v.trait?.toLowerCase().includes(term) ||
          v.source?.toLowerCase().includes(term)
      )
    );
  }, [searchTerm, verses]);

  const handleChant = (verseId: string) => {
    setChantCounts((prev) => ({
      ...prev,
      [verseId]: (prev[verseId] || 0) + 1,
    }));
  };

  const handleDistraction = (verseId: string) => {
    setDistractionCounts((prev) => ({
      ...prev,
      [verseId]: (prev[verseId] || 0) + 1,
    }));
  };

  const handleEndChant = async (verseId: string) => {
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData?.session?.user;

    if (!user) {
      alert("Please log in to record your Bhakti progress 🙏");
      return;
    }

    const chantCount = chantCounts[verseId] || 0;
    const distractionCount = distractionCounts[verseId] || 0;

    // 1️⃣ Log user actions
    const activities: Omit<UserVerseActivity, "id" | "created_at">[] = [];

    for (let i = 0; i < chantCount; i++) {
      activities.push({ user_id: user.id, verse_id: verseId, action: "chant" });
    }

    for (let i = 0; i < distractionCount; i++) {
      activities.push({ user_id: user.id, verse_id: verseId, action: "distraction" });
    }

    if (activities.length > 0) {
      await supabase.from("user_verse_activity").insert(activities);
    }

    // 2️⃣ Update or insert user_traits
    const { data: existingTraits } = await supabase
      .from("user_traits")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (existingTraits) {
      await supabase
        .from("user_traits")
        .update({
          chant_count: (existingTraits.chant_count ?? 0) + chantCount,
          distraction_count: (existingTraits.distraction_count ?? 0) + distractionCount,
          last_verse_id: verseId,
          last_active: new Date().toISOString(),
          progress_score:
            (existingTraits.progress_score ?? 0) + chantCount * 1 - distractionCount * 0.5,
        })
        .eq("user_id", user.id);
    } else {
      await supabase.from("user_traits").insert({
        user_id: user.id,
        trait: "bhakti",
        chant_count: chantCount,
        distraction_count: distractionCount,
        last_verse_id: verseId,
        last_active: new Date().toISOString(),
        progress_score: chantCount * 1 - distractionCount * 0.5,
      });
    }

    alert("🙏 Bhakti session recorded successfully!");
    setChantCounts({});
    setDistractionCounts({});
    setActiveVerse(null);
  };

  return (
    <div className="space-y-8">

      {/* 🌺 Bhakti Map first */}
      <BhaktiMap />

      {/* 🌸 Flowchart Section */}
      <motion.div
        className="bg-gradient-to-r from-teal-100 via-white to-rose-100 p-6 rounded-2xl shadow-sm border border-teal-200"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold text-center text-teal-700 mb-4">
          How Bhakti Loop Works 🪔
        </h2>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-700">
          {[
            "You view a verse →",
            "You chant with focus →",
            "Repetition strengthens neural patterns →",
            "AI learns your emotional responses →",
            "Bhakti deepens through mindful immersion 🌺",
          ].map((step, i) => (
            <motion.div
              key={i}
              className="px-3 py-2 bg-white rounded-xl shadow border border-gray-200"
              whileHover={{ scale: 1.05 }}
            >
              {step}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 🔍 Search */}
      <div className="flex justify-center">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search verse by keyword, source, or trait..."
          className="w-full max-w-xl p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-teal-500"
        />
      </div>

      {/* 🕉️ Verse Cards */}
      {filteredVerses.map((verse) => (
        <motion.div
          key={verse.id}
          onClick={() => setActiveVerse(verse.id)}
          whileHover={{ scale: 1.02 }}
          className={`p-6 rounded-xl shadow-md border cursor-pointer transition-all ${
            activeVerse === verse.id
              ? "border-teal-500 bg-teal-50"
              : "border-gray-100 bg-white hover:border-teal-300"
          }`}
        >
          <h2 className="text-xl font-semibold text-teal-700 mb-2">
            {verse.verse_text}
          </h2>
          
          {/* 🌿 Show Psychological Trait */}
        {verse.trait && (
        <div className="inline-block mb-2 bg-teal-100 text-teal-700 text-sm font-medium px-3 py-1 rounded-full shadow-sm">
        Works on: {verse.trait}
        </div>
        )}

          {verse.translation && (
            <p className="text-gray-700 italic mb-2">“{verse.translation}”</p>
          )}
          {verse.source && (
            <p className="text-sm text-gray-500 mb-4">Source: {verse.source}</p>
          )}

          {/* 🎵 Audio or Video */}
          {verse.audio_url && (
            <div className="mb-4">
              {verse.audio_url.includes("youtube.com") ? (
                <iframe
                  width="100%"
                  height="200"
                  src={verse.audio_url.replace("watch?v=", "embed/")}
                  title="Bhakti Verse Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              ) : (
                <audio controls src={verse.audio_url} className="w-full" />
              )}
            </div>
          )}

          {activeVerse === verse.id && (
            <div className="flex gap-4">
              <Button
                onClick={() => handleChant(verse.id)}
                className="bg-teal-600 text-white rounded-lg px-4 py-2 hover:bg-teal-700"
              >
                Chant 🙏 ({chantCounts[verse.id] || 0})
              </Button>
              <Button
                onClick={() => handleDistraction(verse.id)}
                className="bg-orange-500 text-white rounded-lg px-4 py-2 hover:bg-orange-600"
              >
                Distraction 😅 ({distractionCounts[verse.id] || 0})
              </Button>
              <Button
                onClick={() => handleEndChant(verse.id)}
                className="bg-gray-700 text-white rounded-lg px-4 py-2 hover:bg-gray-800"
              >
                End Chant 🪔
              </Button>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}






