// components/TwinProfileCard.tsx
import type { RefObject } from "react";
import TwinOrb from "./TwinOrb";
import type { TwinProfile } from "@/lib/twin";

const STYLE: Record<string, { dot: string; text: string; gloss: string }> = {
  Manas: { dot: "bg-[#F4A89A]", text: "text-[#C0604F]", gloss: "the feeling mind" },
  Buddhi: { dot: "bg-[#9CCBEF]", text: "text-[#3F7FAF]", gloss: "discernment" },
  Ahamkara: { dot: "bg-[#F3CF8B]", text: "text-[#9A7416]", gloss: "sense of self" },
  Chitta: { dot: "bg-[#B9A4EA]", text: "text-[#7456BE]", gloss: "stored patterns" },
};

export default function TwinProfileCard({
  profile,
  cardRef,
}: {
  profile: TwinProfile;
  cardRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div ref={cardRef} className="rounded-[2rem] bg-[#FBF8F4] p-8 text-[#2A2640] sm:p-10">
      <div className="flex flex-col items-center gap-6 sm:flex-row">
        <TwinOrb className="h-auto w-40 shrink-0" />
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl">Your inner twin</h2>
          <p className="mt-3 leading-relaxed text-[#6B6788]">{profile.summary}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {profile.faculties.map((f) => {
          const s = STYLE[f.key] ?? STYLE.Chitta;
          return (
            <div key={f.key} className="rounded-3xl border border-[#E3DDF0] p-5">
              <div className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${s.dot}`} />
                <h3 className="font-serif text-xl">{f.key}</h3>
                <span className={`text-sm ${s.text}`}>{s.gloss}</span>
              </div>
              <p className="mt-3 font-medium">{f.headline}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-[#6B6788]">{f.insight}</p>
              <p className="mt-3 border-l-2 border-[#E3DDF0] pl-3 text-sm italic text-[#8A86A5]">{f.evidence}</p>
            </div>
          );
        })}
      </div>

      {profile.triggers.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-sm text-[#8A86A5]">Tends to be set off by</span>
          {profile.triggers.map((t) => (
            <span key={t} className="rounded-full bg-[#F1ECF9] px-3 py-1 text-sm">{t}</span>
          ))}
        </div>
      )}

      <p className="mt-8 font-serif text-xl leading-snug">{profile.question}</p>
      <p className="mt-6 text-xs text-[#8A86A5]">
        A reflection of how you see yourself, based on what you shared. Not a diagnosis or therapy.
      </p>
    </div>
  );
}