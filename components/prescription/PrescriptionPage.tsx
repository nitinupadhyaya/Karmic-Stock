// components/prescription/PrescriptionPage.tsx

import {
  HeartPulse,
  Brain,
  MessageCircle,
  CheckCircle,
} from 'lucide-react';

export function PrescriptionPage() {
  return (
    <div className="bg-[#fafafa] text-slate-800 font-sans">

      {/* PAGE CONTAINER */}
      <div className="max-w-3xl mx-auto px-10 py-16 space-y-16">

        {/* HEADER */}
        <header className="border-b pb-8">
          <p className="uppercase tracking-widest text-xs text-slate-500">
            Emotional Support Prescription
          </p>

          <h1 className="mt-2 font-serif text-4xl text-slate-900">
            7-Day Emotional Reset
          </h1>

          <p className="mt-4 text-slate-600 max-w-xl">
            A guided emotional recovery protocol designed to help your nervous
            system stabilize, your thoughts settle, and clarity return —
            gently, day by day.
          </p>
        </header>

        {/* PATIENT INFO */}
        <section className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <p className="text-slate-500">Issued to</p>
            <p className="font-medium">You</p>
          </div>

          <div>
            <p className="text-slate-500">Issued on</p>
            <p className="font-medium">
              {new Date().toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-slate-500">Issued by</p>
            <p className="font-medium">The Relationships Lab</p>
          </div>

          <div>
            <p className="text-slate-500">Protocol duration</p>
            <p className="font-medium">7 days</p>
          </div>
        </section>

        {/* EXPERIENCE VALIDATION */}
        <section className="bg-white rounded-2xl p-8 shadow-sm space-y-4">
          <h2 className="font-serif text-2xl">
            What you may be experiencing right now
          </h2>

          <ul className="space-y-3 text-slate-600">
            <li>• Sudden emotional waves, heaviness, or panic</li>
            <li>• Repetitive thoughts and unanswered questions</li>
            <li>• Difficulty sleeping or focusing</li>
            <li>• A sense of loss of identity or direction</li>
          </ul>

          <p className="text-sm text-slate-500 pt-2">
            These responses are not signs of weakness — they are normal nervous
            system reactions to emotional disruption.
          </p>
        </section>

        {/* PROTOCOL OVERVIEW */}
        <section className="space-y-8">
          <h2 className="font-serif text-2xl">
            How this protocol helps
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ProtocolCard
              icon={HeartPulse}
              title="Stabilize the nervous system"
              text="Reduce emotional intensity and restore a sense of internal safety."
            />

            <ProtocolCard
              icon={Brain}
              title="Reframe overwhelming thoughts"
              text="Gently separate facts from emotional interpretations."
            />

            <ProtocolCard
              icon={MessageCircle}
              title="Restore language & meaning"
              text="Help you articulate what you’re feeling instead of being consumed by it."
            />

            <ProtocolCard
              icon={CheckCircle}
              title="Return to grounded action"
              text="Move forward with calm, self-respecting decisions."
            />
          </div>
        </section>

        {/* DAILY PRESCRIPTION */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl">
            Daily emotional prescription
          </h2>

          <p className="text-slate-600 max-w-xl">
            Each day includes three short audio sessions. Think of them as
            emotional check-ins — not tasks, not lectures.
          </p>

          <div className="space-y-6">
            <DayBlock
              day="Day 1"
              focus="Emotional safety & grounding"
            />
            <DayBlock
              day="Day 2"
              focus="Reducing rumination"
            />
            <DayBlock
              day="Day 3"
              focus="Understanding emotional triggers"
            />
          </div>
        </section>

        {/* FOOTNOTE */}
        <footer className="pt-12 border-t text-xs text-slate-500 leading-relaxed">
          This emotional prescription is a self-support tool and not a substitute
          for medical or psychological treatment. If distress becomes
          overwhelming, please seek professional help.
        </footer>

      </div>
    </div>
  );
}

/* ---------- SUB COMPONENTS ---------- */

function ProtocolCard({
  icon: Icon,
  title,
  text,
}: any) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm flex gap-4">
      <Icon className="w-6 h-6 text-slate-700 mt-1" />
      <div>
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-slate-600 mt-1">{text}</p>
      </div>
    </div>
  );
}

function DayBlock({
  day,
  focus,
}: {
  day: string;
  focus: string;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="font-semibold">{day}</h3>
      <p className="text-sm text-slate-600 mt-1">{focus}</p>

      <ul className="mt-4 text-sm text-slate-600 space-y-1">
        <li>• Morning: Grounding audio (5–7 min)</li>
        <li>• Afternoon: Perspective reset (5 min)</li>
        <li>• Evening: Emotional integration (6–8 min)</li>
      </ul>
    </div>
  );
}
