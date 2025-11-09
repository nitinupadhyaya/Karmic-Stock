"use client";

import React from "react";
import dynamic from "next/dynamic";
import { supabase } from "@/lib/supabaseClient";
import type { Database } from "@/types/supabase";

type BhaktiVerse = Database["public"]["Tables"]["bhaktiverses"]["Row"];

interface BhaktiComponentProps {
  verses: BhaktiVerse[];
  userId?: string | null;
}

// ✅ Dynamic import with explicit props type
const BhaktiComponent = dynamic<BhaktiComponentProps>(
  () => import("@/components/BhaktiComponent"),
  { ssr: false }
);

export default async function BhaktiPage() {
  const { data, error } = await supabase.from("bhaktiverses").select("*").limit(10);

  if (error) console.error("Error loading verses:", error);

  const verses: BhaktiVerse[] = data ?? [];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
        🕉️ Computational Bhakti Loop
      </h1>
      <BhaktiComponent verses={verses} />
    </div>
  );
}






