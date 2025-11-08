"use client";

import { useEffect, useState } from "react";
import { createServerClient } from "@/lib/supabase/serverClient";
import type { Database } from "@/types/supabase";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Brain,
  Repeat,
  Sparkles,
  AlertCircle,
  BookOpen,
  Search,
} from "lucide-react";

type BhaktiVerse = Database["public"]["Tables"]["bhaktiverses"]["Row"];

export default function BhaktiPage() {
  const supabase = createServerClient();

  const [searchQuery, setSearchQuery] = useState("");
  const [verses, setVerses] = useState<BhaktiVerse[]>([]);
  const [currentVerseIndex, setCurrentVerseIndex] = useState(0);
  const [chantCount, setChantCount] = useState(0);
  const [distractionCount, setDistractionCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fetch verses by trait keyword
  async function fetchVersesForTrait(trait: string) {
    setLoading(true);
    const { data, error } = await supabase
      .from("bhaktiverses")
      .select(
        "id, verse_text, translation, interpretation, source, trait, audio_url, chapter, verse_number, tags"
      )
      .ilike("trait", `%${trait}%`)
      .limit(10);

    if (error) {
      console.error("Error fetching verses:", error.message);
    } else {
      setVerses(data || []);
      setCurrentVerseIndex(0);
    }
    setLoading(false);
  }

  const handleDistraction = () => {
    setDistractionCount((d) => d + 1);
    alert("🙏 Awareness noted. Take a deep breath and resume chanting.");
  };

  const currentVerse = verses[currentVerseIndex];

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">
        🕉 Computational Bhakti Loop
      </h1>
      <p className="text-center text-gray-600 mb-10">
        Where devotion meets data-driven awareness. Choose your focus trait,
        chant associated verses, and track your inner evolution intelligently.
      </p>

      {/* --- Flowchart --- */}
      <div className="grid md:grid-cols-6 gap-3 mb-10 text-sm text-gray-700">
        <div className="flex flex-col items-center text-center">
          <Brain className="h-6 w-6 text-blue-500 mb-1" />
          <p>Intention</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <BookOpen className="h-6 w-6 text-green-500 mb-1" />
          <p>Select Trait</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <Repeat className="h-6 w-6 text-yellow-500 mb-1" />
          <p>Chant / Focus</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <AlertCircle className="h-6 w-6 text-red-500 mb-1" />
          <p>Distraction Log</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <Sparkles className="h-6 w-6 text-purple-500 mb-1" />
          <p>Reflection</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <Brain className="h-6 w-6 text-indigo-500 mb-1" />
          <p>AI Insight</p>
        </div>
      </div>

      {/* --- Chatbot-style Search Input --- */}
      <div className="flex items-center gap-3 mb-8">
        <input
          type="text"
          placeholder="🕊 What do you want to work on today? (e.g. overcoming grief)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-green-300"
        />
        <Button
          onClick={() => fetchVersesForTrait(searchQuery)}
          disabled={!searchQuery || loading}
        >
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>

      {loading && (
        <p className="text-center text-gray-500 italic mb-4">
          Fetching verses...
        </p>
      )}

      {/* --- Verses Display --- */}
      {verses.length > 0 && !loading && (
        <div className="mt-6">
          <Card className="p-4 mb-4">
            <p className="font-serif text-lg mb-2">
              {currentVerse?.verse_text}
            </p>
            <p className="text-gray-700 italic mb-2">
              {currentVerse?.translation}
            </p>
            {currentVerse?.interpretation && (
              <p className="text-sm text-gray-600 mb-2">
                {currentVerse.interpretation}
              </p>
            )}
            <p className="text-sm text-gray-500">
              {currentVerse?.source}{" "}
              {currentVerse?.chapter && `• ${currentVerse.chapter}`}{" "}
              {currentVerse?.verse_number && `• ${currentVerse.verse_number}`}
            </p>

            {currentVerse?.audio_url && (
              <iframe
                width="100%"
                height="180"
                src={`${currentVerse.audio_url}?autoplay=0`}
                title="Chant Audio"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg mt-3"
              ></iframe>
            )}
          </Card>

          {/* --- Verse Navigation --- */}
          <div className="flex justify-between mb-4">
            <Button
              variant="outline"
              onClick={() =>
                setCurrentVerseIndex((i) =>
                  i > 0 ? i - 1 : verses.length - 1
                )
              }
            >
              ← Previous
            </Button>
            <Button
              onClick={() =>
                setCurrentVerseIndex((i) =>
                  i < verses.length - 1 ? i + 1 : 0
                )
              }
            >
              Next →
            </Button>
          </div>

          {/* --- Chant & Distraction --- */}
          <div className="flex items-center gap-3 mb-4">
            <Button
              onClick={() => setChantCount((c) => c + 1)}
              className="bg-green-600 hover:bg-green-700"
            >
              Chant +1 ({chantCount})
            </Button>
            <Button
              variant="outline"
              onClick={handleDistraction}
              className="flex items-center border-red-500 text-red-600 hover:bg-red-50"
            >
              <AlertCircle className="w-4 h-4 mr-2" /> Distraction (
              {distractionCount})
            </Button>
          </div>
        </div>
      )}

      {!loading && verses.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          Type a focus area above to begin your Bhakti journey 🌿
        </p>
      )}
    </div>
  );
}



