import {
  Waves,
  HeartHandshake,
  Ear,
  ShieldCheck,
} from "lucide-react";

export function ShaktiRythmPreview() {
  return (
    <div className="bg-[#fffaf3] text-slate-800 font-sans">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-12 md:py-16 space-y-14">

        {/* HEADER */}
        <header className="border-b border-amber-100 pb-8">
          <p className="uppercase tracking-[0.3em] text-[10px] text-amber-600">
            Relational Rhythm Guide
          </p>

          <h1 className="mt-3 font-serif text-3xl md:text-4xl text-slate-900">
            3-Day Shakti Rhythm
          </h1>

          <p className="mt-4 text-slate-600 max-w-xl">
            A short, grounded companion for men to navigate emotionally sensitive
            phases — with steadiness, clarity, and respect for what her body and
            nervous system are moving through.
          </p>
        </header>

        {/* ISSUED INFO */}
        <section className="grid grid-cols-2 gap-6 text-sm bg-white/70 rounded-2xl px-6 py-5 border border-amber-100">
          <InfoItem label="Prepared for" value="You" />
          <InfoItem label="Prepared on" value={new Date().toLocaleDateString()} />
          <InfoItem label="Offered by" value="The Relationships Lab" />
          <InfoItem label="Rhythm duration" value="3 days (repeatable)" />
        </section>

        {/* VALIDATION */}
        <section className="bg-gradient-to-br from-rose-50/80 via-amber-50/70 to-emerald-50/70 rounded-2xl p-7 md:p-8 border border-rose-100/70 shadow-sm space-y-4">
          <h2 className="font-serif text-2xl text-slate-900">
            What men often notice during these days
          </h2>

          <ul className="space-y-3 text-slate-700 text-sm md:text-[15px]">
            <li>• Emotional sensitivity that feels sudden or hard to predict</li>
            <li>• Small remarks carrying unexpected weight</li>
            <li>• Feeling blamed or pushed away without clear cause</li>
            <li>• Wanting to help — and somehow making it worse</li>
          </ul>

          <p className="text-xs md:text-sm text-slate-600 pt-2">
            These are not personal failures or communication breakdowns.  
            They are nervous-system and rhythm mismatches.
          </p>
        </section>

        {/* HOW IT HELPS */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl text-slate-900">
            What this rhythm supports
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            <ProtocolCard
              icon={Waves}
              title="Read the emotional field"
              text="Learn to recognise when emotions are information, not accusation."
              color="from-rose-50 to-rose-100"
            />

            <ProtocolCard
              icon={Ear}
              title="Stay present without fixing"
              text="Know when listening and steadiness help more than solutions."
              color="from-sky-50 to-sky-100"
            />

            <ProtocolCard
              icon={HeartHandshake}
              title="Offer calm regulation"
              text="Become a steady reference point without suppressing yourself."
              color="from-amber-50 to-amber-100"
            />

            <ProtocolCard
              icon={ShieldCheck}
              title="Protect trust and safety"
              text="Reduce damage caused by misinterpretation, pressure, or timing."
              color="from-emerald-50 to-emerald-100"
            />
          </div>
        </section>

        {/* 3-DAY RHYTHM */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl text-slate-900">
            The 3-Day Rhythm
          </h2>

          <p className="text-slate-700 max-w-xl text-sm md:text-[15px]">
            Each day offers a short orientation and a brief audio.  
            This is not therapy or education — it is practical attunement.
          </p>

          <div className="space-y-4">
            <DayBlock
              day="Day 1"
              focus="Her Body Is Working Hard"
              items={[
                "Why energy is low even after rest",
                "How physical discomfort amplifies emotion",
                "Audio: Staying steady without fixing",
              ]}
              accent="border-l-4 border-rose-300"
            />

            <DayBlock
              day="Day 2"
              focus="The Mind Is More Permeable"
              items={[
                "Why words land deeper during this phase",
                "How to avoid defensive or corrective reactions",
                "Audio: Becoming a calm regulator",
              ]}
              accent="border-l-4 border-amber-300"
            />

            <DayBlock
              day="Day 3"
              focus="Safety Without Performance"
              items={[
                "Connection without pressure or expectation",
                "Understanding intimacy, touch, and timing",
                "Audio: Closing the rhythm with dignity",
              ]}
              accent="border-l-4 border-emerald-300"
            />
          </div>
        </section>

        {/* FOOTNOTE */}
        <footer className="pt-10 border-t border-amber-100 text-xs text-slate-500 leading-relaxed">
          This guide supports relational awareness and nervous-system safety.  
          It does not replace medical, psychological, or relationship counselling.
        </footer>
      </div>
    </div>
  );
}

/* ---------- REUSED SUB COMPONENTS ---------- */

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 font-medium text-slate-900 text-sm">{value}</p>
    </div>
  );
}

function ProtocolCard({
  icon: Icon,
  title,
  text,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
  color: string;
}) {
  return (
    <div
      className={`rounded-xl p-5 shadow-sm border border-slate-100 bg-gradient-to-br ${color}`}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-white/70 flex items-center justify-center shadow-sm">
          <Icon className="w-5 h-5 text-slate-700" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900 text-sm md:text-[15px]">
            {title}
          </h3>
          <p className="text-xs md:text-sm text-slate-700 mt-1.5">{text}</p>
        </div>
      </div>
    </div>
  );
}

function DayBlock({
  day,
  focus,
  items,
  accent,
}: {
  day: string;
  focus: string;
  items: string[];
  accent: string;
}) {
  return (
    <div
      className={`bg-white rounded-xl p-5 shadow-sm border border-slate-100 ${accent}`}
    >
      <h3 className="font-semibold text-slate-900 text-sm md:text-[15px]">
        {day}
      </h3>
      <p className="text-xs md:text-sm text-slate-700 mt-1.5">{focus}</p>

      <ul className="mt-3 text-xs md:text-sm text-slate-700 space-y-1.5">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
