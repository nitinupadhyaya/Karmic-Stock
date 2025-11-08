"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { AlertCircle, Repeat, Sparkles } from "lucide-react";

interface Verse {
  id: string;
  verse_text: string;
  translation: string | null;
  interpretation: string | null;
  audio_url: string | null;
  source: string | null;
  trait: string | null;
}

export default function BhaktiComponent() {
  const [verses, setVerses] = useState<Verse[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [selectedVerse, setSelectedVerse] = useState<Verse | null>(null);
  const [chantCount, setChantCount] = useState(0);
  const [distractionCount, setDistractionCount] = useState(0);
  const [reflection, setReflection] = useState<string>("");

  // 🧘🏽 Fetch verses
  const fetchVerses = async (trait?: string) => {
    setLoading(true);
    const q = supabase
      .from("bhaktiverses")
      .select("*")
      .ilike("trait", `%${trait || query}%`)
      .limit(5);
    const { data, error } = await q;
    setLoading(false);
    if (error) console.error(error);
    else setVerses(data || []);
  };

  // 🪷 Fetch Groq-based recommendations
  const fetchRecommendations = async () => {
    try {
      const res = await fetch("/api/bhakti/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const { recommendations } = await res.json();
      if (recommendations?.length) setRecommendations(recommendations);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
    }
  };

  // 💫 Log chanting/distraction to Supabase
  const logActivity = async (action: "chant" | "distraction") => {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user || !selectedVerse) return;
    await supabase.from("user_verse_activity").insert({
      user_id: user.id,
      verse_id: selectedVerse.id,
      action,
    });
  };

  // 🌼 Generate reflection insight via Groq
  const fetchReflection = async () => {
    try {
      const res = await fetch("/api/bhakti/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verse: selectedVerse?.verse_text,
          chantCount,
          distractionCount,
        }),
      });
      const data = await res.json();
      if (data?.reflection) setReflection(data.reflection);
    } catch (err) {
      console.error("Error generating reflection:", err);
    }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await fetchVerses(query);
    await fetchRecommendations();
  };

  const handleChant = async () => {
    setChantCount((c) => c + 1);
    await logActivity("chant");
    await fetchReflection();
  };

  const handleDistraction = async () => {
    setDistractionCount((d) => d + 1);
    alert("🧘 Awareness noted. Take a breath and refocus.");
    await logActivity("distraction");
    await fetchReflection();
  };

  useEffect(() => {
    fetchRecommendations(); // show default ideas
  }, []);

  // 🕉️ Chant mode UI
  if (selectedVerse) {
    return (
      <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
        <Button
          variant="outline"
          onClick={() => setSelectedVerse(null)}
          className="mb-4"
        >
          ← Back
        </Button>
        <h2 className="text-2xl font-semibold mb-3">Chant Mode</h2>
        <p className="text-lg font-serif mb-3">{selectedVerse.verse_text}</p>
        <p className="text-sm text-gray-600 italic mb-2">
          {selectedVerse.translation}
        </p>
        <p className="text-sm text-gray-500 mb-4">{selectedVerse.source}</p>

        {selectedVerse.audio_url && (
          <iframe
            width="100%"
            height="150"
            src={`${selectedVerse.audio_url}?autoplay=0`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-lg mb-4"
          ></iframe>
        )}

        <div className="flex gap-3 mb-4">
          <Button
            onClick={handleChant}
            className="bg-green-600 hover:bg-green-700 text-white flex items-center"
          >
            <Repeat className="w-4 h-4 mr-2" /> Chant +1 ({chantCount})
          </Button>
          <Button
            variant="destructive"
            onClick={handleDistraction}
            className="flex items-center"
          >
            <AlertCircle className="w-4 h-4 mr-2" /> Distraction ({distractionCount})
          </Button>
        </div>

        {/* ✨ Reflection Insight */}
        {reflection && (
          <div className="mt-6 p-4 bg-gradient-to-r from-pink-50 to-yellow-50 rounded-xl border border-pink-200 shadow-sm">
            <div className="flex items-center mb-2 text-pink-700 font-medium">
              <Sparkles className="w-5 h-5 mr-2" />
              Daily Bhakti Insight
            </div>
            <p className="text-gray-800 leading-relaxed">{reflection}</p>
          </div>
        )}
      </div>
    );
  }

  // 🪶 Default (Search + Recommendations)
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

      {/* Recommendations */}
      {!verses.length && (
        <div className="text-center mb-6">
          <p className="text-gray-600 mb-2">
            Not sure where to begin? Try reflecting on:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {recommendations.map((r) => (
              <Button
                key={r}
                variant="outline"
                onClick={() => {
                  setQuery(r);
                  fetchVerses(r);
                }}
              >
                {r}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Verse List */}
      {loading && <p className="text-gray-500 text-center">Loading verses...</p>}
      <div className="space-y-4">
        {verses.map((v) => (
          <div
            key={v.id}
            onClick={() => setSelectedVerse(v)}
            className="p-4 border rounded-xl cursor-pointer hover:bg-gray-50"
          >
            <p className="text-lg font-medium mb-2">{v.verse_text}</p>
            <p className="text-sm text-gray-600 mb-1">{v.translation}</p>
            <p className="text-sm text-gray-500 italic">{v.source}</p>
          </div>
        ))}
      </div>
    </div>
  );
}



