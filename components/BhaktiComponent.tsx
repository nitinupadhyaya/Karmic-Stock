"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";

export default function BhaktiComponent({ user }: { user: any }) {
  const [verses, setVerses] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchVerses = async (trait?: string) => {
    setLoading(true);
    let q = supabase.from("verses").select("*");
    if (trait) q = q.ilike("trait", `%${trait}%`);
    const { data, error } = await q.limit(5);
    setLoading(false);
    if (error) console.error(error);
    else setVerses(data || []);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchVerses(query);
  };

  useEffect(() => {
    fetchVerses(); // initial load
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-semibold mb-4 text-center">
        Computational Bhakti Practice
      </h1>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="What do you want to work on today? (e.g., grief, focus)"
          className="flex-grow px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-400"
        />
        <Button type="submit" className="bg-teal-600 text-white">Search</Button>
      </form>

      {loading && <p className="text-gray-500">Loading verses...</p>}

      <div className="space-y-4">
        {verses.map((v) => (
          <div key={v.id} className="p-4 border rounded-xl">
            <p className="text-lg font-medium mb-2">{v.verse_text}</p>
            <p className="text-sm text-gray-600 mb-1">{v.translation}</p>
            <p className="text-sm text-gray-500 italic mb-2">{v.interpretation}</p>
            {v.audio_url && (
              <audio controls className="w-full">
                <source src={v.audio_url} type="audio/mpeg" />
              </audio>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
