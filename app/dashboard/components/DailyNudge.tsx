"use client";

import { Button } from "@/components/ui/button";

interface DailyNudgeProps {
  text: string;
  credits?: number;
  debits?: number;
  onComplete: (creditsDelta: number, debitsDelta: number) => void;
}

export default function DailyNudge({
  text,
  credits = 0,
  debits = 0,
  onComplete,
}: DailyNudgeProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md text-center">
      <p className="text-gray-700 mb-4">{text}</p>
      <Button
        onClick={() => onComplete(credits, debits)}
        className="bg-teal-600 text-white rounded-xl px-6 py-2 hover:bg-teal-700"
      >
        Do It ✅
      </Button>
    </div>
  );
}

