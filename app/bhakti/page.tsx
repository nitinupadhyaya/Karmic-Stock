// app/bhakti/page.tsx
"use client";

import React from "react";
import BhaktiComponent from "@/components/BhaktiComponent";

export default function BhaktiPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
        🕉️ Computational Bhakti Loop
      </h1>
      <BhaktiComponent />
    </div>
  );
}



