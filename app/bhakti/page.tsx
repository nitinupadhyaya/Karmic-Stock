"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Repeat, Sparkles, AlertCircle, BookOpen } from "lucide-react";

interface Verse {
  id: number;
  text: string;
  meaning: string;
  source: string;
  audioUrl?: string;
}

interface Trait {
  id: number;
  name: string;
  description?: string;
  verses: Verse[];
}

const bhaktiTraits: Trait[] = [
  {
    id: 1,
    name: "Overcoming Fear",
    description: "Develop courage and faith through Hanuman’s example.",
    verses: [
      {
        id: 1,
        text: "संकट से हनुमान छुड़ावै",
        meaning: "Hanuman rescues devotees from all troubles.",
        source: "Hanuman Chalisa, Verse 25",
        audioUrl: "https://www.youtube.com/embed/BkYhKqf6kz0",
      },
      {
        id: 2,
        text: "न हन्यते हन्यमाने शरीरे",
        meaning: "The soul is indestructible; it cannot be slain when the body is slain.",
        source: "Bhagavad Gita 2.20",
        audioUrl: "https://www.youtube.com/embed/_Uq8B5szZgY",
      },
    ],
  },
  {
    id: 2,
    name: "Humility in Service",
    description: "Serve selflessly like Hanuman, anchored in divine purpose.",
    verses: [
      {
        id: 1,
        text: "लाय सजीवन लखन जियाये",
        meaning: "You brought the Sanjeevani herb and revived Lakshmana.",
        source: "Hanuman Chalisa, Verse 29",
      },
      {
        id: 2,
        text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन",
        meaning: "You have the right to work, but not to the fruits thereof.",
        source: "Bhagavad Gita 2.47",
      },
    ],
  },
];

export default function BhaktiPage() {
  const [selectedTrait, setSelectedTrait] = useState<Trait | null>(null);
  const [currentVerseIndex, setCurrentVerseIndex] = useState(0);
  const [chantCount, setChantCount] = useState(0);
  const [distractionCount, setDistractionCount] = useState(0);

  const handleDistraction = () => {
    setDistractionCount((d) => d + 1);
    alert("🙏 Awareness noted. Take a deep breath and resume chanting.");
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center mb-4 text-gray-800">
        🕉 Computational Bhakti Loop
      </h1>
      <p className="text-center text-gray-600 mb-10">
        Where spiritual devotion meets data-driven self-awareness. Choose a
        Bhakti trait to meditate on, chant the associated verses, and track your
        focus. Over time, your Bhakti journey evolves intelligently.
      </p>

      {/* Flowchart Section */}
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

      {!selectedTrait ? (
        <div className="grid gap-4">
          {bhaktiTraits.map((trait) => (
            <Card
              key={trait.id}
              className="hover:bg-gray-50 transition cursor-pointer"
              onClick={() => setSelectedTrait(trait)}
            >
              <CardContent className="p-4">
                <h2 className="text-lg font-semibold">{trait.name}</h2>
                <p className="text-gray-600">{trait.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-3">{selectedTrait.name}</h2>
          <p className="text-gray-600 mb-4">{selectedTrait.description}</p>

          <Card className="p-4 mb-4">
            <p className="font-serif text-lg mb-2">
              {selectedTrait.verses[currentVerseIndex].text}
            </p>
            <p className="text-gray-700 italic mb-2">
              {selectedTrait.verses[currentVerseIndex].meaning}
            </p>
            <p className="text-sm text-gray-500">
              {selectedTrait.verses[currentVerseIndex].source}
            </p>

            {selectedTrait.verses[currentVerseIndex].audioUrl && (
              <iframe
                width="100%"
                height="180"
                src={`${selectedTrait.verses[currentVerseIndex].audioUrl}?autoplay=0`}
                title="Chant Audio"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg mt-3"
              ></iframe>
            )}
          </Card>

          <div className="flex justify-between mb-4">
            <Button
              variant="outline"
              onClick={() =>
                setCurrentVerseIndex((i) =>
                  i > 0 ? i - 1 : selectedTrait.verses.length - 1
                )
              }
            >
              ← Previous
            </Button>
            <Button
              onClick={() =>
                setCurrentVerseIndex((i) =>
                  i < selectedTrait.verses.length - 1 ? i + 1 : 0
                )
              }
            >
              Next →
            </Button>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <Button
              onClick={() => setChantCount((c) => c + 1)}
              className="bg-green-600 hover:bg-green-700"
            >
              Chant +1 ({chantCount})
            </Button>
            <Button
              variant="destructive"
              onClick={handleDistraction}
              className="flex items-center"
            >
              <AlertCircle className="w-4 h-4 mr-2" /> Distraction ({distractionCount})
            </Button>
          </div>

          <Button variant="secondary" onClick={() => setSelectedTrait(null)}>
            Back to Traits
          </Button>
        </div>
      )}
    </div>
  );
}



