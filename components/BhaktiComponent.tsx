"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import type { Database } from "@/types/supabase";

type BhaktiVerse = Database["public"]["Tables"]["bhaktiverses"]["Row"];

export default function BhaktiComponent({ user }: { user?: { id: string } }) {
  const [verses, setVerses] = useState<BhaktiVerse[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [reflectingVerseId, setReflectingVerseId] = useState<string | null>(
    null
  );
  const [reflections, setReflections] = useState<Record<string, string>>({});

  // 🕉 Fetch verses based on user trait or query
  const fetchVerses = async (trait?: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("bhaktiverses")
      .select("*")
      .ilike("trait", `%${trait || ""}%`)
      .limit(5);

    if (error) console.error("[fetchVerses] Error:", error);
    setVerses(data || []);
    setLoading(false);
  };

  // 🪷 Handle search form
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchVerses(query);
  };

  // ✨ Get reflection from Groq API
  const handleReflect = async (verse: BhaktiVerse) => {
    setReflectingVerseId(verse.id);
    try {
      const res = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verseText: verse.verse_text,
          userIntent: query || "spiritual growth",
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setReflections((prev) => ({ ...prev, [verse.id]: data.reflection }));
      } else {
        setReflections((prev) => ({
          ...prev,
          [verse.id]: "⚠️ Could not fetch reflection.",
        }));
      }
    } catch (err) {
      console.error("[handleReflect] Error:", err);
      setReflections((prev) => ({
        ...prev,
        [verse.id]: "⚠️ Network error while reflecting.",
      }));
    } finally {
      setReflectingVerseId(null);
    }
  };

  useEffect(() => {
    fetchVerses(); // Initial load
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-semibold mb-4 text-center">
        🕉 Computational Bhakti Practice
      </h1>

      {/* 🔍 Search */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setQuery(e.target.value)
          }
          placeholder="What do you want to work on today? (e.g., grief, focus)"
          className="flex-grow px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400"
        />
        <Button type="submit" className="bg-teal-600 text-white">
          Search
        </Button>
      </form>

       {/* 🌸 Recommended Verses Section */}
    {!query && !loading && verses.length === 0 && (
  <div className="mt-6">
    <h3 className="text-md font-medium text-gray-700 mb-2">
      ✨ Not sure where to begin?
    </h3>
    <p className="text-sm text-gray-500 mb-3">
      Explore these timeless Bhakti themes:
    </p>
    <div className="flex flex-wrap gap-2">
      {["Courage", "Peace", "Devotion", "Faith", "Humility"].map((trait) => (
        <Button
          key={trait}
          variant="outline"
          onClick={() => fetchVerses(trait)}
          className="text-sm"
        >
          {trait}
        </Button>
      ))}
    </div>
  </div>
    )}


      {loading && <p className="text-gray-500">Loading verses...</p>}

      {/* 📜 Verse List */}
      <div className="space-y-4">
        {verses.map((v) => (
          <div key={v.id} className="p-4 border rounded-xl">
            <p className="text-lg font-medium mb-2">{v.verse_text}</p>
            {v.translation && (
              <p className="text-sm text-gray-600 mb-1">{v.translation}</p>
            )}
            {v.interpretation && (
              <p className="text-sm text-gray-500 italic mb-2">
                {v.interpretation}
              </p>
            )}

            {v.audio_url && (
              <audio controls className="w-full my-2">
                <source src={v.audio_url} type="audio/mpeg" />
              </audio>
            )}

            {/* ✨ Reflect Button */}
            <div className="mt-3">
              <Button
                onClick={() => handleReflect(v)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
                disabled={reflectingVerseId === v.id}
              >
                {reflectingVerseId === v.id ? (
                  <span className="flex items-center">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Reflecting...
                  </span>
                ) : (
                  "Reflect on this verse"
                )}
              </Button>
            </div>

            {/* 🧘 Reflection Display */}
            {reflections[v.id] && (
              <div className="mt-3 p-3 bg-purple-50 rounded-md text-sm whitespace-pre-line">
                {reflections[v.id]}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
