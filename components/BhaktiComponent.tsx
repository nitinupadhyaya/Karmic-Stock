"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface Verse {
  id: string;
  verse_text: string;
  translation: string | null;
  interpretation: string | null;
  source: string | null;
  trait: string | null;
  audio_url: string | null;
}

export default function BhaktiComponent() {
  const [query, setQuery] = useState("");
  const [verses, setVerses] = useState<Verse[]>([]);
  const [selectedVerse, setSelectedVerse] = useState<Verse | null>(null);
  const [chantCount, setChantCount] = useState(0);
  const [distractions, setDistractions] = useState(0);
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState("");
  const router = useRouter();

  // ✅ Fetch verses (or recommendations if empty)
  const fetchVerses = async (trait?: string) => {
    setLoading(true);
    try {
      if (trait) {
        const { data, error } = await supabase
          .from("bhaktiverses")
          .select("*")
          .ilike("trait", `%${trait}%`)
          .limit(5);
        if (error) throw error;
        setVerses(data || []);
      } else {
        // no query → call /api/bhakti/recommend
        const res = await fetch("/api/bhakti/recommend", { method: "GET" });
        const rec = await res.json();
        setVerses(rec.verses || []);
      }
    } catch (err) {
      console.error("Error fetching verses:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVerses();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchVerses(query);
  };

  const handleChant = async () => {
    setChantCount((c) => c + 1);
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;
    await supabase
      .from("user_bhakti_stats")
      .upsert({
        user_id: user.id,
        total_chants: chantCount + 1,
        last_verse: selectedVerse?.verse_text || "",
        updated_at: new Date().toISOString(),
      })
      .select();
  };

  const handleDistraction = async () => {
    setDistractions((d) => d + 1);
    alert("🙏 Awareness noted. Take a deep breath and return to focus.");
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;
    await supabase
      .from("user_bhakti_stats")
      .upsert({
        user_id: user.id,
        total_distractions: distractions + 1,
        updated_at: new Date().toISOString(),
      })
      .select();
  };

  const handleReflection = async () => {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;
    const res = await fetch("/api/bhakti/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: user.id }),
    });
    const data = await res.json();
    setInsight(data.insight);
  };

  useEffect(() => {
  console.log("Verses loaded:", verses);
  }, [verses]);


  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-semibold mb-4 text-center">
        Computational Bhakti Practice
      </h1>

      {/* Search Bar */}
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

      {/* Recommendation note */}
      {!query && verses.length > 0 && (
        <p className="text-center text-gray-500 mb-4">
          🌱 Not sure where to begin? Here are some recommended verses:
        </p>
      )}

      {/* Verse List or Active Chant */}
{/* Verse List or Active Chant */}
{loading ? (
  <p className="text-gray-500">Loading verses...</p>
) : selectedVerse ? (
  // --- ACTIVE CHANT VIEW ---
  <div className="border rounded-xl p-4 shadow-md bg-orange-50">
    <p className="text-lg font-medium mb-2">{selectedVerse.verse_text}</p>
    <p className="text-sm text-gray-600 mb-1">{selectedVerse.translation}</p>
    <p className="text-sm text-gray-500 italic mb-2">
      {selectedVerse.interpretation}
    </p>

    {selectedVerse.audio_url && (
      <audio controls className="w-full mb-3">
        <source src={selectedVerse.audio_url} type="audio/mpeg" />
      </audio>
    )}

    <div className="flex gap-3 mt-4">
      <Button
        onClick={handleChant}
        className="bg-green-600 hover:bg-green-700 text-white"
      >
        Chant +1 ({chantCount})
      </Button>
      <Button
        variant="destructive"
        onClick={handleDistraction}
        className="flex items-center"
      >
        😌 Distraction ({distractions})
      </Button>
    </div>

    <div className="flex gap-2 mt-4">
      <Button variant="outline" onClick={() => setSelectedVerse(null)}>
        ← Back to Verses
      </Button>
      <Button variant="secondary" onClick={handleReflection}>
        🌸 Reflect
      </Button>
    </div>

    {insight && (
      <div className="mt-4 p-3 rounded-lg bg-yellow-50 border border-yellow-200 text-gray-700 italic">
        {insight}
      </div>
    )}
  </div>
) : (
  // --- VERSE LIST VIEW ---
  <div className="space-y-4">
    {verses.length === 0 ? (
      <p className="text-center text-gray-500">
        No verses found. Try a different keyword or refresh for new
        recommendations 🌿
      </p>
    ) : (
      <>
        <h3 className="text-center text-gray-700 font-medium mb-2">
          ✨ Select a verse to begin chanting:
        </h3>
        {verses.map((v) => (
          <div
            key={v.id}
            className="p-4 border rounded-xl hover:bg-gray-50 cursor-pointer transition"
            onClick={() => setSelectedVerse(v)}
          >
            <p className="text-lg font-medium mb-1">{v.verse_text}</p>
            <p className="text-sm text-gray-600">{v.translation}</p>
            {v.trait && (
              <p className="text-xs text-gray-400 italic">
                Quality: {v.trait}
              </p>
            )}
          </div>
        ))}
      </>
    )}
    </div>
    )}


      {/* View Progress */}
      <div className="mt-8 text-center">
        <Button
          onClick={() => router.push("/bhakti/progress")}
          className="bg-indigo-600 text-white"
        >
          📊 View Progress
        </Button>
      </div>
    </div>
  );
}



