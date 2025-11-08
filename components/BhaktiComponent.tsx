"use client";

import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabaseClient";
import type { Database } from "@/types/supabase";

type BhaktiVerse = Database["public"]["Tables"]["bhaktiverses"]["Row"];

const BhaktiComponent: React.FC = () => {
  const [verses, setVerses] = useState<BhaktiVerse[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ id: string } | null>(null);

  // load current user (client-side)
  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        console.warn("Could not get user:", error.message);
        return;
      }
      if (!mounted) return;
      setUser(data.user ?? null);
    })();
    return () => { mounted = false; };
  }, []);

  // 🔹 Fetch verses from Supabase
  useEffect(() => {
    const fetchVerses = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("bhaktiverses").select("*");
      if (error) console.error("Error fetching verses:", error);
      else setVerses(data || []);
      setLoading(false);
    };
    fetchVerses();
  }, []);

  // 🔹 Fetch personalized recommendations from API
  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const res = await fetch("/api/bhakti/recommend", { method: "POST" });
        const data = await res.json();
        if (data?.recommendations) {
          setRecommendations(data.recommendations);
        }
      } catch (err) {
        console.error("Error fetching recommendations:", err);
      }
    };
    fetchRecommendations();
  }, []);

  // 🔹 Log user actions (chant, distraction)
  const logAction = async (verseId: string, action: "chant" | "distraction") => {
    if (!user) {
      console.warn("User not logged in; cannot log activity.");
      return;
    }
    try {
      const { error } = await supabase.from("user_verse_activity").insert({
        user_id: user.id,
        verse_id: verseId,
        action,
      });
      if (error) console.error("Error logging activity:", error);
    } catch (err) {
      console.error("Error logging verse action:", err);
    }
  };

  const filteredVerses = searchQuery
    ? verses.filter((verse) =>
        (verse.trait ?? "").toLowerCase().includes(searchQuery.toLowerCase())
      )
    : verses;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-semibold text-center">🕉️ Bhakti Reflection</h1>

      {/* 🔍 Search Bar */}
      <div className="w-full flex space-x-2">
        <Input
          type="text"
          placeholder="Enter a quality (e.g., patience, love, surrender)"
          value={searchQuery}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* 🪷 Verse Display */}
      {loading ? (
        <p>Loading verses...</p>
      ) : filteredVerses.length > 0 ? (
        filteredVerses.map((verse) => (
          <div
            key={verse.id}
            className="w-full bg-white/10 rounded-2xl p-4 shadow-md space-y-3"
          >
            <p className="text-lg font-medium">{verse.verse_text}</p>
            <p className="text-sm italic">{verse.translation}</p>
            <p className="text-sm text-gray-400">{verse.interpretation}</p>
            {verse.audio_url && (
              <audio controls className="w-full mt-2">
                <source src={verse.audio_url} type="audio/mpeg" />
              </audio>
            )}

            <div className="flex justify-between mt-3">
              <Button variant="outline" onClick={() => logAction(verse.id, "chant")}>
                Chant +1
              </Button>
              <Button variant="ghost" onClick={() => logAction(verse.id, "distraction")}>
                I got distracted
              </Button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-400">No verses found for this quality.</p>
      )}

      {/* 🌼 Recommendations */}
      {recommendations.length > 0 && (
        <div className="w-full bg-white/5 rounded-2xl p-4 shadow-inner mt-6">
          <h2 className="text-xl font-semibold mb-2 text-center">🌿 Recommended for You</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {recommendations.map((rec, i) => (
              <Button key={i} variant="secondary" onClick={() => setSearchQuery(rec)}>
                {rec}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BhaktiComponent;


