import {
  HeartPulse,
  Brain,
  MessageCircle,
  CheckCircle,
} from 'lucide-react';

export function PrescriptionPage() {
  return (
    <div className="bg-[#fffaf3] text-slate-800 font-sans">
      {/* PAGE CONTAINER */}
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-12 md:py-16 space-y-14">
        {/* HEADER */}
        <header className="border-b border-amber-100 pb-8">
          <p className="uppercase tracking-[0.3em] text-[10px] text-amber-600">
            Emotional Support Prescription
          </p>

          <h1 className="mt-3 font-serif text-3xl md:text-4xl text-slate-900">
            7-Day Emotional Reset
          </h1>

          <p className="mt-4 text-slate-600 max-w-xl">
            A guided emotional recovery protocol designed to help your nervous
            system stabilise, your thoughts settle, and clarity return —
            gently, day by day.
          </p>
        </header>

        {/* PATIENT INFO */}
        <section className="grid grid-cols-2 gap-6 text-sm bg-white/70 rounded-2xl px-6 py-5 border border-amber-100">
          <InfoItem label="Issued to" value="You" />
          <InfoItem
            label="Issued on"
            value={new Date().toLocaleDateString()}
          />
          <InfoItem label="Issued by" value="The Relationships Lab" />
          <InfoItem label="Protocol duration" value="7 days" />
        </section>

        {/* EXPERIENCE VALIDATION */}
        <section className="bg-gradient-to-br from-rose-50/80 via-amber-50/70 to-emerald-50/70 rounded-2xl p-7 md:p-8 border border-rose-100/70 shadow-sm space-y-4">
          <h2 className="font-serif text-2xl text-slate-900">
            What you may be experiencing right now
          </h2>

          <ul className="space-y-3 text-slate-700 text-sm md:text-[15px]">
            <li>• Sudden emotional waves, heaviness, or panic</li>
            <li>• Repetitive thoughts and unanswered questions</li>
            <li>• Difficulty sleeping or focusing</li>
            <li>• A sense of loss of identity or direction</li>
          </ul>

          <p className="text-xs md:text-sm text-slate-600 pt-2">
            These responses are not signs of weakness — they are normal nervous
            system reactions to emotional disruption.
          </p>
        </section>

        {/* PROTOCOL OVERVIEW */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl text-slate-900">
            How this protocol helps
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            <ProtocolCard
              icon={HeartPulse}
              title="Stabilise the nervous system"
              text="Reduce emotional intensity and restore a sense of internal safety."
              color="from-rose-50 to-rose-100"
            />

            <ProtocolCard
              icon={Brain}
              title="Reframe overwhelming thoughts"
              text="Gently separate facts from emotional interpretations."
              color="from-sky-50 to-sky-100"
            />

            <ProtocolCard
              icon={MessageCircle}
              title="Restore language & meaning"
              text="Help you articulate what you’re feeling instead of being consumed by it."
              color="from-amber-50 to-amber-100"
            />

            <ProtocolCard
              icon={CheckCircle}
              title="Return to grounded action"
              text="Move forward with calm, self-respecting decisions."
              color="from-emerald-50 to-emerald-100"
            />
          </div>
        </section>

        {/* DAILY PRESCRIPTION */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl text-slate-900">
            Daily emotional prescription
          </h2>

          <p className="text-slate-700 max-w-xl text-sm md:text-[15px]">
            Each day includes descriptions of felt emotions, three emotional doses to reflect upon and three short audio sessions. Think of them as
            emotional check-ins — not tasks, not lectures.
          </p>

          <div className="space-y-4 md:space-y-5">
            <DayBlock1
              day="Day 1"
              focus="Stabilising the System"
              accent="border-l-4 border-rose-300"
            />
            <DayBlock2
              day="Day 2"
              focus="Reducing Emotional Reactivity"
              accent="border-l-4 border-amber-300"
            />
            <DayBlock3
              day="Day 3"
              focus="Restoring Perspective"
              accent="border-l-4 border-emerald-300"
            />
            <DayBlock4
              day="Day 4"
              focus="Reclaiming Inner Agency"
              accent="border-l-4 border-rose-300"
            />
            <DayBlock5
              day="Day 5"
              focus="Language and Meaning"
              accent="border-l-4 border-amber-300"
            />
            <DayBlock6
              day="Day 6"
              focus="Forward Orientation"
              accent="border-l-4 border-emerald-300"
            />
            <DayBlock7
              day="Day 7"
              focus="Integration & Continuity"
              accent="border-l-4 border-rose-300"
            />
          </div>

        </section>

        {/* FOOTNOTE */}
        <footer className="pt-10 border-t border-amber-100 text-xs text-slate-500 leading-relaxed">
          This emotional prescription is a self-support tool and not a
          substitute for medical or psychological treatment. If distress
          becomes overwhelming, please seek professional help.
        </footer>
      </div>
    </div>
  );
}

/* ---------- SUB COMPONENTS ---------- */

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

function DayBlock1({
  day,
  focus,
  accent,
}: {
  day: string;
  focus: string;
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
        <li>• Morning Audio: Grounding audio (~3 min)</li>
        <li>• Afternoon Audio: A brief cognitive pause (~3 min)</li>
        <li>• Evening Audio: Gentle emotional integration (~3 min)</li>
      </ul>
    </div>
  );
}

function DayBlock2({
  day,
  focus,
  accent,
}: {
  day: string;
  focus: string;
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
        <li>• Morning Audio: Breath-led regulation (~3 min)</li>
        <li>• Afternoon Audio: Identifying what is happening (~3 min)</li>
        <li>• Evening Audio: Allowing emotions to pass (~3 min)</li>
      </ul>
    </div>
  );
}

function DayBlock3({
  day,
  focus,
  accent,
}: {
  day: string;
  focus: string;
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
        <li>• Morning Audio: Sensory expansion (~3 min)</li>
        <li>• Afternoon Audio: Cognitive reframing (~3 min)</li>
        <li>• Evening Audio: Resting in the unknown (~3 min)</li>
      </ul>
    </div>
  );
}

function DayBlock4({
  day,
  focus,
  accent,
}: {
  day: string;
  focus: string;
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
        <li>• Morning Audio: Physiological reset (~3 min)</li>
        <li>• Afternoon Audio: The Circle of Control (~3 min)</li>
        <li>• Evening Audio: Validating your survival (~3 min)</li>
      </ul>
    </div>
  );
}

function DayBlock5({
  day,
  focus,
  accent,
}: {
  day: string;
  focus: string;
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
        <li>• Morning Audio: Silence practice (~3 min)</li>
        <li>• Afternoon Audio: Narrative correction (~3 min)</li>
        <li>• Evening Audio: Speaking to the inner self (~3 min)</li>
      </ul>
    </div>
  );
}

function DayBlock6({
  day,
  focus,
  accent,
}: {
  day: string;
  focus: string;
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
        <li>• Morning Audio: Visualizing a future version (~3 min)</li>
        <li>• Afternoon Audio: Micro-action (~3 min)</li>
        <li>• Evening Audio: Cutting the energetic cord (~3 min)</li>
      </ul>
    </div>
  );
}


function DayBlock7({
  day,
  focus,
  accent,
}: {
  day: string;
  focus: string;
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
        <li>• Morning Audio: Reviewing the toolkit (~3 min)</li>
        <li>• Afternoon Audio: Defining your new Dharma (~3 min)</li>
        <li>• Evening Audio: Final seal of gratitude (~3 min)</li>
      </ul>
    </div>
  );
}
