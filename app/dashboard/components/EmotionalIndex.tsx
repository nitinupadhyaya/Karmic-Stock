"use client";

interface EmotionalIndexProps {
  score: number;
}

export default function EmotionalIndex({ score }: EmotionalIndexProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md text-center max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Your Emotional Index</h2>
      <p className="text-5xl font-bold text-teal-600">{score}</p>
      <p className="text-gray-600 mt-2">Based on baseline and relationship credits/debits</p>
    </div>
  );
}

