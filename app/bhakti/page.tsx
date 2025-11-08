"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Database } from "@/types/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Type from Supabase
type BhaktiVerse = Database["public"]["Tables"]["bhaktiverses"]["Row"];

export default function BhaktiPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [verses, setVerses] = useState<BhaktiVerse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedTrait, setSelectedTrait] = useState<string | null>(null);

  // Fetch verses from Supabase by trait or search keyword
  const fetchVerses = async (query?: string) => {
    setLoading(true);
    setError(null);

    let verseQuery = supabase.from("bhaktiverses").select("*");

    if (query) {
      // Case-insensitive text search in trait or tags or verse text
      verseQuery = verseQuery.or(
        `trait.ilike.%${query}%,verse_text.ilike.%${query}%,tags.cs.{${query}}`
      );
    }

    const { data, error } = await verseQuery;

    if (error) {
      console.error("Error fetching verses:", error);
      setError(error.message);
    } else if (data) {
      setVerses(data); // ✅ now perfectly typed
    }

    setLoading(false);
  };

  // Initial load
  useEffect(() => {
    fetchVerses();
  }, []);

  // Handle chatbot-style user prompt
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSelectedTrait(searchQuery);
      fetchVerses(searchQuery);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      {/* 🌸 Intro Section */}
      <section className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-green-700">🕉️ Computational Bhakti Loop</h1>
        <p className="text-gray-600">
          A fusion of devotion, reflection, and data-driven mindfulness.
          Repetition reinforces neural and spiritual pathways — each click, a step
          toward stillness.
        </p>

        {/* Conceptual Flowchart (simplified) */}
        <div className="p-4 bg-green-50 rounded-lg text-sm text-gray-700">
          <p>✨ <b>Loop:</b> Focus → Chant → Reflect → Record → Reinforce</p>
          <p>
            Each interaction deepens awareness. AI observes progress to guide your next verse.
          </p>
        </div>
      </section>

      {/* 💬 Chatbot-style search */}
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        <Input
          value={searchQuery}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSearchQuery(e.target.value)
            }

          placeholder='Ask, e.g. "overcoming grief" or "focus in meditation"'
          className="flex-1 border-gray-300"
        />
        <Button type="submit">Search</Button>
      </form>

      {/* ⏳ Loading or error state */}
      {loading && <p className="text-gray-500">Fetching verses...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* 📜 Verse list */}
      {!loading && verses.length > 0 && (
        <div className="space-y-6">
          {verses.map((v) => (
            <div
              key={v.id}
              className="p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition"
            >
              <p className="text-lg font-semibold text-green-700">{v.verse_text}</p>
              {v.translation && (
                <p className="text-gray-700 mt-2 italic">{v.translation}</p>
              )}
              {v.interpretation && (
                <p className="text-gray-600 mt-2">{v.interpretation}</p>
              )}
              <p className="text-sm text-gray-500 mt-2">
                Source: {v.source} {v.chapter && `– Chapter ${v.chapter}`}
              </p>

              {/* 🔊 Audio playback */}
              {v.audio_url && (
                <audio
                  controls
                  src={v.audio_url}
                  className="mt-3 w-full"
                  onEnded={() => console.log("Verse complete!")}
                />
              )}

              {/* 🎧 YouTube fallback (optional) */}
              {v.audio_url?.includes("youtube.com") && (
                <div className="mt-3">
                  <iframe
                    width="100%"
                    height="200"
                    src={v.audio_url.replace("watch?v=", "embed/")}
                    allow="autoplay"
                  ></iframe>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 🧘 Empty state */}
      {!loading && verses.length === 0 && (
        <p className="text-gray-500 text-center">
          No verses found. Try another keyword or devotional trait.
        </p>
      )}
    </div>
  );
}




