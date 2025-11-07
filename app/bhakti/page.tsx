"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const bhaktiTraits = [
  { id: 1, name: "Overcoming Fear", source: "Hanuman Chalisa", verse: "Bhoot Pisaach Nikat Nahi Aave, Mahabir Jab Naam Sunave" },
  { id: 2, name: "Improving Focus", source: "Bhagavad Gita", verse: "Yogasthaḥ kuru karmāṇi — Perform your actions with equanimity." },
  { id: 3, name: "Developing Devotion", source: "Hanuman Chalisa", verse: "Tumharo mantra Vibheeshan maanaa, Lankeswar bhaye sab jag jana." },
  { id: 4, name: "Overcoming Grief", source: "Bhagavad Gita", verse: "Na tvevaham jatu nasam — The soul is eternal; it neither dies nor is born." },
];

export default function BhaktiPage() {
  const [selectedTrait, setSelectedTrait] = useState<any>(null);
  const [chantCount, setChantCount] = useState(0);
  const [isChanting, setIsChanting] = useState(false);

  const handleStart = () => {
    setIsChanting(true);
    setChantCount(0);
  };

  const handleChant = () => setChantCount((c) => c + 1);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50 to-yellow-100 flex flex-col items-center p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-3xl font-bold mb-4 text-center">🕉️ Bhakti Loop</h1>
        <p className="text-center text-gray-700 max-w-xl mb-6">
          Choose a virtue or focus area inspired by the <strong>Hanuman Chalisa</strong> or <strong>Bhagavad Gita</strong>.
        </p>

        {!selectedTrait ? (
          <div className="grid sm:grid-cols-2 gap-4 w-full max-w-3xl">
            {bhaktiTraits.map((trait) => (
              <Card key={trait.id} className="cursor-pointer hover:shadow-md" onClick={() => setSelectedTrait(trait)}>
                <CardHeader>
                  <CardTitle>{trait.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 italic">{trait.source}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="max-w-lg w-full mt-8 text-center">
            <CardHeader>
              <CardTitle>{selectedTrait.name}</CardTitle>
              <p className="text-sm text-gray-500">{selectedTrait.source}</p>
            </CardHeader>
            <CardContent>
              <p className="text-lg italic text-orange-800 mb-4">“{selectedTrait.verse}”</p>

              {!isChanting ? (
                <Button onClick={handleStart} className="bg-orange-600 text-white">
                  Begin Chant
                </Button>
              ) : (
                <div>
                  <p className="text-gray-600 mb-2">Tap each time you chant:</p>
                  <Button onClick={handleChant} className="bg-orange-500 text-white px-6 py-2">
                    Chant Count: {chantCount}
                  </Button>

                  <Button
                    onClick={() => setIsChanting(false)}
                    variant="outline"
                    className="mt-4 border-orange-500 text-orange-600"
                  >
                    End Session
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
