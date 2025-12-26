"use client";

import { useState } from "react";
import { saveSankalpaBoard,refineSankalpa,reflectAlignment } from "@/lib/sankalpa-actions";

export function SankalpaBoard() {
  const [vision, setVision] = useState("");
  const [sankalpa, setSankalpa] = useState("");
  const [thought, setThought] = useState("");
  const [speech, setSpeech] = useState("");
  const [action, setAction] = useState("");
  const [reflection, setReflection] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRefine() {
    setLoading(true);
    const refined = await refineSankalpa(vision);
    setSankalpa(refined);
    setLoading(false);
  }

  async function handleReflect() {
    setLoading(true);
    const result = await reflectAlignment({
      sankalpa,
      thought,
      speech,
      action,
    });
    setReflection(result);
    setLoading(false);
  }

  async function handleSave() {
    await saveSankalpaBoard({
      vision,
      sankalpa,
      thought,
      speech,
      action,
      reflection,
    });
    alert("Saved. Return to this space whenever you need clarity.");
  }

  return (
    <section className="space-y-12">
      {/* Vision */}
      <div>
        <label className="block mb-2 font-medium">
          Your Vision
        </label>
        <textarea
          value={vision}
          onChange={(e) => setVision(e.target.value)}
          placeholder="Write freely. What are you truly seeking to cultivate?"
          className="w-full min-h-[180px] p-4 border rounded-lg leading-relaxed"
        />
      </div>

      {/* Sankalpa */}
      <div>
        <label className="block mb-2 font-medium">
          Your Sankalpa
        </label>
        <textarea
          value={sankalpa}
          onChange={(e) => setSankalpa(e.target.value)}
          placeholder="Distill your vision into one steady inner resolve."
          className="w-full min-h-[100px] p-4 border rounded-lg"
        />
        <button
          onClick={handleRefine}
          disabled={loading}
          className="mt-2 text-sm underline"
        >
          Help me refine this
        </button>
      </div>

      {/* Karma Mapping */}
      <div className="grid gap-6 md:grid-cols-3">
        <KarmaInput title="Thought Karma" value={thought} setValue={setThought} />
        <KarmaInput title="Speech Karma" value={speech} setValue={setSpeech} />
        <KarmaInput title="Action Karma" value={action} setValue={setAction} />
      </div>

      {/* Reflection */}
      <div>
        <button
          onClick={handleReflect}
          disabled={loading}
          className="text-sm underline"
        >
          Reflect on alignment
        </button>

        {reflection && (
          <p className="mt-4 italic text-muted-foreground leading-relaxed">
            {reflection}
          </p>
        )}
      </div>

      {/* CTA */}
      <div className="flex gap-4">
        <button onClick={handleSave} className="px-6 py-2 border rounded-lg">
          Save & return later
        </button>

        <a
          href="/emotional-reset"
          className="px-6 py-2 bg-black text-white rounded-lg"
        >
          Explore the 7-Day Emotional Reset
        </a>
      </div>
    </section>
  );
}

function KarmaInput({
  title,
  value,
  setValue,
}: {
  title: string;
  value: string;
  setValue: (v: string) => void;
}) {
  return (
    <div>
      <label className="block mb-2 font-medium">{title}</label>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full min-h-[80px] p-3 border rounded-lg"
      />
    </div>
  );
}
