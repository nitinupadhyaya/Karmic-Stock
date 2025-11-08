"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";

interface BhaktiVerse {
  id: string;
  verse_text: string;
  translation: string | null;
  interpretation: string | null;
  source: string | null;
  trait: string | null;
  audio_url: string | null;
  chapter: string | null;
  verse_number: string | null;
  tags: string[] | null;
  created_at: string | null;
}

export default function BhaktiComponent() {
  const [verses, setVerses] = useState<BhaktiVerse[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedVerse, setSelectedVerse] = useState<BhaktiVerse | null>(null);
  const [chantCount, setChantCount] = useState(0);
  const [distractionCount, setDistractionCount] = useState(0);
  const [reflection, setReflection] = useState<string | null>(null);

  // 🔍 Fetch verses from Supabase
  const fetchVerses = async (trait?: string) => {
    setLoading(true);
    let q = supabase.from("bhaktiverses").select("*");
    if (trait && trait.trim() !== "") {
      q = q.ilike("trait", `%${trait}%`);
    } else {
      q = q.limit(5); // show popular verses when no search query
    }

    const { data, error } = await q;
    setLoading(false);

    if (error) {
        console.error("Supabase error:", error);
    } else {
    console.log("Fetched verses:", data); // ✅ this runs when data is received
    setVerses(data || []);
    }
}


  // 🧠 Get reflection from Groq (AI Insight)
  const generateReflection = async () => {
    if (!selectedVerse) return;
    try {
      const res = await fetch("/api/bhakti/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verse_text: selectedVerse.verse_text,
          trait: selectedVerse.trait,
          chantCount,
          distractionCount,
        }),
      });
      const { reflection } = await res.json();
      setReflection(reflection);
    } catch (err) {
      console.error("Reflection fetch error:", err);
    }
  };

  useEffect(() => {
    fetchVerses();
  }, []);

  useEffect(() => {
  console.log("✅ BhaktiComponent mounted — calling fetchVerses()");
  fetchVerses();
}, []);


  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setReflection(null);
    setSelectedVerse(null);
    fetchVerses(query);
  };

  const handleDistraction = () => {
    setDistractionCount((d) => d + 1);
    alert("🙏 Awareness noted. Take a breath and refocus.");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-semibold mb-4 text-center">
        🕉 Computational Bhakti Practice
      </h1>

      {/* 🔍 Search Bar */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What do you want to work on today? (e.g., focus, fear, humility)"
          className="flex-grow px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400"
        />
        <Button type="submit" className="bg-teal-600 text-white">
          Search
        </Button>
      </form>

      {/* 🧘‍♂️ Initial or Recommendation Section */}
      {!query && verses.length > 0 && !selectedVerse && (
        <div className="mb-6 text-center text-gray-600">
          <p className="mb-2">✨ Not sure where to begin?</p>
          <p>Try one of these popular Bhakti themes:</p>
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {Array.from(new Set(verses.map((v) => v.trait)))
              .slice(0, 4)
              .map((trait) => (
                <Button
                  key={trait}
                  variant="outline"
                  onClick={() => {
                    setQuery(trait || "");
                    fetchVerses(trait || "");
                  }}
                >
                  {trait || "General Devotion"}
                </Button>
              ))}
          </div>
        </div>
      )}

      {loading && <p className="text-gray-500">Loading verses...</p>}

      {/* 🙏 Verse List or Chant View */}
      {!selectedVerse ? (
        <div className="space-y-4">
          {verses.map((v) => (
            <div
              key={v.id}
              onClick={() => {
                setSelectedVerse(v);
                setChantCount(0);
                setDistractionCount(0);
                setReflection(null);
              }}
              className="p-4 border rounded-xl hover:bg-gray-50 cursor-pointer transition"
            >
              <p className="text-lg font-medium mb-2">{v.verse_text}</p>
              <p className="text-sm text-gray-600 mb-1">{v.translation}</p>
              <p className="text-sm text-gray-500 italic mb-2">{v.interpretation}</p>
              <p className="text-xs text-gray-400">
                {v.source} — {v.trait}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-4 border rounded-xl bg-gray-50">
          <h2 className="text-lg font-semibold mb-2">
            {selectedVerse.trait || "Bhakti Practice"}
          </h2>
          <p className="text-xl font-serif mb-2">{selectedVerse.verse_text}</p>
          <p className="text-gray-600 mb-2">{selectedVerse.translation}</p>
          <p className="text-gray-500 italic mb-4">{selectedVerse.interpretation}</p>

          {selectedVerse.audio_url && (
            <audio controls className="w-full mb-4">
              <source src={selectedVerse.audio_url} type="audio/mpeg" />
            </audio>
          )}

          <div className="flex gap-3 mb-4">
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={() => setChantCount((c) => c + 1)}
            >
              Chant +1 ({chantCount})
            </Button>
            <Button variant="destructive" onClick={handleDistraction}>
              Distraction ({distractionCount})
            </Button>
            <Button variant="outline" onClick={generateReflection}>
              Reflect
            </Button>
          </div>

          {reflection && (
            <div className="p-4 bg-teal-50 border-l-4 border-teal-400 rounded">
              <p className="text-teal-700 italic">{reflection}</p>
            </div>
          )}

          <div className="mt-6 text-center">
            <Button variant="secondary" onClick={() => setSelectedVerse(null)}>
              ← Back to Verses
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}




