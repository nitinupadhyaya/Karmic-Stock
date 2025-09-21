"use client";

import { Button } from "@/components/ui/button";

interface RelationshipCardProps {
  name: string;
  type: "Self" | "Other" | "Divine";
  credits: number;
  debits: number;
  onUpdate: (creditsDelta: number, debitsDelta: number) => void;
}

export default function RelationshipCard({
  name,
  type,
  credits,
  debits,
  onUpdate,
}: RelationshipCardProps) {
  const balance = credits - debits;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <p className="text-sm text-gray-500 mb-4">{type} relationship</p>

      <div className="flex justify-between items-center mb-4">
        <span className="text-green-600 font-medium">+{credits} credits</span>
        <span className="text-red-600 font-medium">-{debits} debits</span>
      </div>

      <p className="text-lg font-bold mb-4">
        Balance:{" "}
        <span className={balance >= 0 ? "text-teal-600" : "text-red-600"}>
          {balance}
        </span>
      </p>

      <div className="flex gap-2">
        <Button
          onClick={() => onUpdate(1, 0)}
          className="bg-teal-600 text-white rounded-xl px-4 py-2 hover:bg-teal-700"
        >
          + Credit
        </Button>
        <Button
          onClick={() => onUpdate(0, 1)}
          className="bg-red-600 text-white rounded-xl px-4 py-2 hover:bg-red-700"
        >
          + Debit
        </Button>
      </div>
    </div>
  );
}

