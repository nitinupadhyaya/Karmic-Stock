"use client";

import React, { useEffect, useState } from "react";
import BhaktiComponent from "@/components/BhaktiComponent";
import { supabase } from "@/lib/supabaseClient";
import type { Database } from "@/types/supabase";

type BhaktiVerse = Database["public"]["Tables"]["bhaktiverses"]["Row"];

export default function BhaktiPage() {
  const [verses, setVerses] = useState<BhaktiVerse[]>([]);

  useEffect(() => {
    const fetchVerses = async () => {
      const { data, error } = await supabase
        .from("bhaktiverses")
        .select("*")
        .limit(3);

      if (error) {
        console.error("Error fetching verses:", error);
      } else if (data) {
        setVerses(data);
      }
    };

    fetchVerses();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
        🕉️ Computational Bhakti Loop
      </h1>

      <BhaktiComponent verses={verses} />
    </div>
  );
}





