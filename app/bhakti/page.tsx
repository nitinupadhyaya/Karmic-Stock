"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Trait {
  id: number;
  name: string;
  source: string;
  verse: string;
  description?: string;
  guidance?: string;
}

const bhaktiTraits: Trait[] = [
  {
    id: 1,
    name: "Overcoming Fear",
    source: "Hanuman Chalisa",
    verse: "संकट से हनुमान छुड़ावै",
    description: "Strengthen courage and resilience.",
    guidance: "Reflect on a small fear you can compassionately meet today.",
  },
  {
    id: 2,
    name: "Improving Focus",
    source: "Bhagavad Gita",
    verse: "योगस्थः कुरु कर्माणि — Perform actions with equanimity.",
    description: "Train attention and steady mind.",
    guidance: "When the mind wanders, gently bring it back to the breath.",
  },
  {
    id: 3,
    name: "Developing Devotion",
    source: "Hanuman Chalisa",
    verse: "जय हनुमान ज्ञान गुन सागर",
    description: "Cultivate surrender and heartfelt devotion.",
    guidance: "Softly repeat the name and feel devotion as warmth in the chest.",
  },
  {
    id: 4,
    name: "Overcoming Grief",
    source: "Bhagavad Gita",
    verse: "न त्वहम् जातु नासम् — The soul is eternal; it neither dies nor is born.",
    description: "Use bhakti to steady sorrow and find perspective.",
    guidance: "Allow grief to be seen without identifying with it.",
  },
];

export default function BhaktiPage() {
  const [selectedTrait, setSelectedTrait] = useState<Trait | null>(null);
  const [chantCount, setChantCount] = useState<number>(0);
  const [isChanting, setIsChanting] = useState<boolean>(false);

  const handleStart = () => {
    setIsChanting(true);
    setChantCount(0);
  };

  const handleChant = () => setChantCount((c) => c + 1);

  const handleEnd = () => {
    setIsChanting(false);
    // TODO: persist session to Supabase (bhakti_sessions) here
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50 to-yellow-100 flex flex-col items-center p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-4xl">
        <h1 className="text-3xl font-bold mb-4 text-center">🕉️ Bhakti Loop</h1>
        <p className="text-center text-gray-700 max-w-xl mx-auto mb-6">
          Choose a virtue or focus area inspired by the <strong>Hanuman Chalisa</strong> or{" "}
          <strong>Bhagavad Gita</strong>. Practice by chanting or silently repeating the verse, and
          gently note distractions.
        </p>

        {!selectedTrait ? (
          <div className="grid sm:grid-cols-2 gap-4 w-full max-w-3xl mx-auto">
            {bhaktiTraits.map((trait) => (
              <div key={trait.id} onClick={() => setSelectedTrait(trait)}>
                <Card className="cursor-pointer hover:shadow-md">
                  <CardHeader>
                    <CardTitle>{trait.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 italic">{trait.source}</p>
                    <p className="mt-2 text-gray-700">{trait.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-8">
            <Card className="max-w-lg w-full text-center">
              <CardHeader>
                <CardTitle>{selectedTrait.name}</CardTitle>
                <p className="text-sm text-gray-500">{selectedTrait.source}</p>
              </CardHeader>
              <CardContent>
                <p className="text-lg italic text-orange-800 mb-4">“{selectedTrait.verse}”</p>
                <p className="text-gray-600 mb-4">{selectedTrait.guidance}</p>

                {!isChanting ? (
                  <div className="flex items-center justify-center gap-4">
                    <Button onClick={handleStart} className="bg-orange-600 text-white">
                      Begin Chant
                    </Button>
                    <Button variant="outline" onClick={() => setSelectedTrait(null)}>
                      Choose Another
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-gray-600 mb-2">Tap each time you chant:</p>
                    <div className="flex items-center justify-center gap-3">
                      <Button onClick={handleChant} className="bg-orange-500 text-white px-6 py-2">
                        Chant Count: {chantCount}
                      </Button>
                      <Button onClick={handleEnd} variant="outline" className="border-orange-500 text-orange-600">
                        End Session
                      </Button>
                    </div>

                    <div className="mt-4 text-sm text-gray-600">
                      <p>Quick reflection: How did chanting feel today?</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="mt-6 text-center">
              <Button variant="outline" onClick={() => setSelectedTrait(null)}>
                ← Back to Habits
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

