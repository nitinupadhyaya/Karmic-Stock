import React from "react";
import BhaktiComponent from "@/components/BhaktiComponent";
import { supabase } from "@/lib/supabaseClient";

export default async function BhaktiPage() {
  const { data: verses, error } = await supabase
    .from("bhakti_verses")
    .select("*");

  if (error) {
    console.error("Error loading verses:", error);
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
        🕉️ Computational Bhakti Loop
      </h1>
      <BhaktiComponent verses={verses || []} />
    </div>
  );
}




