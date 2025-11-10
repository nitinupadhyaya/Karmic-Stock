"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Database } from "@/types/supabase";
import { RadialBarChart, RadialBar, PolarAngleAxis, Legend, ResponsiveContainer } from "recharts";

type UserTraits = Database["public"]["Tables"]["user_traits"]["Row"];

export default function BhaktiMap() {
  //const [traits, setTraits] = useState<UserTraits[]>([]);
  type TraitProgress = {
  trait: string;
  progress_score: number | null;
 };

const [traits, setTraits] = useState<TraitProgress[]>([]);

  useEffect(() => {
    const fetchTraits = async () => {
      const { data: session } = await supabase.auth.getSession();
      const userId = session.session?.user.id;
      if (!userId) return;
      const { data } = await supabase
        .from("user_traits")
        .select("trait, progress_score")
        .eq("user_id", userId);
      setTraits(data || []);
    };
    fetchTraits();
  }, []);

  const chartData = traits.map((t) => ({
    name: t.trait,
    progress: Math.min(Number(t.progress_score ?? 0), 100),
    fill: `hsl(${Math.random() * 360}, 70%, 50%)`,
  }));

  return (
    <div className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold text-center text-teal-600 dark:text-teal-300 mb-4">
        🌺 Your Bhakti Progress Map
      </h2>
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <RadialBarChart innerRadius="20%" outerRadius="100%" data={chartData}>
            <PolarAngleAxis type="number" domain={[0, 100]} />
            <RadialBar dataKey="progress" />
            <Legend iconSize={10} layout="horizontal" align="center" />
          </RadialBarChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-center text-gray-500">Start chanting to grow your Bhakti Map 🌼</p>
      )}
    </div>
  );
}
