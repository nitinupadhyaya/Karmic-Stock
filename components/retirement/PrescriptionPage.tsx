import {
  HeartPulse,
  Brain,
  MessageCircle,
  CheckCircle,
} from 'lucide-react';

type Variant = 'employee' | 'hr' | 'spouse';

const CONTENT = {
  employee: {
    kicker: 'Emotional Transition Program',
    title: 'From Role to Presence',
    description:
      'A guided emotional transition program for professionals approaching retirement.',
    issuedTo: 'Employees',
    experienceTitle: 'What you may be experiencing',
    experiences: [
      'Quiet anxiety about what comes next',
      'Emotional ups and downs without clear reasons',
      'Reduced motivation or restlessness',
      'Concerns about relevance or usefulness',
    ],
    experienceNote:
      'These are common responses during identity transitions.',
    helpTitle: 'How this program helps',
    benefits: [
      {
        icon: HeartPulse,
        title: 'Emotional Stabilisation',
        text: 'Regulate internal turbulence during transition.',
        color: 'from-rose-50 to-rose-100',
      },
      {
        icon: Brain,
        title: 'Identity Reframing',
        text: 'Separate who you are from what you did.',
        color: 'from-sky-50 to-sky-100',
      },
      {
        icon: MessageCircle,
        title: 'Meaning Reconstruction',
        text: 'Reconnect with purpose beyond work.',
        color: 'from-amber-50 to-amber-100',
      },
      {
        icon: CheckCircle,
        title: 'Forward Orientation',
        text: 'Enter retirement grounded and clear.',
        color: 'from-emerald-50 to-emerald-100',
      },
    ],
    structureTitle: '7-Day Transition Framework',
    structureNote:
      'Each day includes short reflective audio sessions and prompts.',
    days: [
      { day: 'Day 1', focus: 'Understanding the Transition Shock' },
      { day: 'Day 2', focus: 'Calming Emotional Reactivity' },
      { day: 'Day 3', focus: 'Separating Role from Self' },
      { day: 'Day 4', focus: 'Reclaiming Inner Agency' },
      { day: 'Day 5', focus: 'Redefining Meaning' },
      { day: 'Day 6', focus: 'Imagining the Next Phase' },
      { day: 'Day 7', focus: 'Integration & Continuity' },
    ],
    footer:
      'This program supports emotional preparation and is not clinical therapy.',
  },

  hr: {
    kicker: 'Organizational Wellbeing Initiative',
    title: 'Retirement Readiness Program',
    description:
      'A preventive emotional wellbeing offering for employees approaching retirement.',
    issuedTo: 'Organizations',
    experienceTitle: 'Why this matters',
    experiences: [
      'Emotional disengagement in final employment years',
      'Anxiety masked as withdrawal or irritability',
      'Post-retirement identity loss',
      'Family stress impacting wellbeing',
    ],
    experienceNote:
      'These risks are preventable with early emotional preparation.',
    helpTitle: 'Organizational benefits',
    benefits: [
      {
        icon: HeartPulse,
        title: 'Prepared Employees',
        text: 'Smoother emotional disengagement.',
        color: 'from-rose-50 to-rose-100',
      },
      {
        icon: Brain,
        title: 'Dignified Transitions',
        text: 'Employees exit feeling respected.',
        color: 'from-sky-50 to-sky-100',
      },
      {
        icon: CheckCircle,
        title: 'Preventive Wellbeing',
        text: 'Low-cost, scalable support.',
        color: 'from-emerald-50 to-emerald-100',
      },
    ],
    structureTitle: 'Program structure',
    structureNote:
      'Self-paced, no facilitation required, no data shared with HR.',
    days: [
      { day: 'Overview', focus: '7-day reflective audio-based program' },
    ],
    footer:
      'No personal data or disclosures are shared with the organization.',
  },

  spouse: {
    kicker: 'Companion Guide',
    title: 'Walking Into the Next Phase Together',
    description:
      'A gentle guide for spouses and family members of professionals approaching retirement.',
    issuedTo: 'Families',
    experienceTitle: 'What you may be noticing',
    experiences: [
      'Mood changes or emotional withdrawal',
      'Restlessness or irritability',
      'Sensitivity around usefulness',
      'Unspoken tension about the future',
    ],
    experienceNote:
      'These are signs of identity transition, not rejection.',
    helpTitle: 'How this guide helps',
    benefits: [
      {
        icon: HeartPulse,
        title: 'Emotional Understanding',
        text: 'Recognise what’s happening beneath the surface.',
        color: 'from-rose-50 to-rose-100',
      },
      {
        icon: MessageCircle,
        title: 'Supportive Presence',
        text: 'Be there without fixing or escalating.',
        color: 'from-amber-50 to-amber-100',
      },
    ],
    structureTitle: 'How you’ll be guided',
    structureNote:
      'Daily insights, reflections, and short grounding audios.',
    days: [
      { day: 'Daily', focus: 'Understanding • Reflecting • Supporting' },
    ],
    footer:
      'This guide supports emotional presence and understanding.',
  },
};

export function PrescriptionPage({ variant }: { variant: Variant }) {
  const content = CONTENT[variant];

  return (
    <div className="bg-[#fffaf3] text-slate-800 font-sans">
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-12 md:py-16 space-y-14">

        {/* HEADER */}
        <header className="border-b border-amber-100 pb-8">
          <p className="uppercase tracking-[0.3em] text-[10px] text-amber-600">
            {content.kicker}
          </p>

          <h1 className="mt-3 font-serif text-3xl md:text-4xl text-slate-900">
            {content.title}
          </h1>

          <p className="mt-4 text-slate-600 max-w-xl">
            {content.description}
          </p>
        </header>

        {/* INFO */}
        <section className="grid grid-cols-2 gap-6 text-sm bg-white/70 rounded-2xl px-6 py-5 border border-amber-100">
          <InfoItem label="Designed for" value={content.issuedTo} />
          <InfoItem label="Format" value="Self-paced" />
          <InfoItem label="Duration" value="7 days" />
          <InfoItem label="Created by" value="The Relationships Lab" />
        </section>

        {/* EXPERIENCE / WHY */}
        <section className="bg-gradient-to-br from-rose-50/80 via-amber-50/70 to-emerald-50/70 rounded-2xl p-7 border border-rose-100 shadow-sm space-y-4">
          <h2 className="font-serif text-2xl text-slate-900">
            {content.experienceTitle}
          </h2>

          <ul className="space-y-3 text-slate-700 text-sm">
            {content.experiences.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>

          <p className="text-xs text-slate-600 pt-2">
            {content.experienceNote}
          </p>
        </section>

        {/* HOW IT HELPS */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl text-slate-900">
            {content.helpTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {content.benefits.map((b) => (
              <ProtocolCard key={b.title} {...b} />
            ))}
          </div>
        </section>

        {/* STRUCTURE */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl text-slate-900">
            {content.structureTitle}
          </h2>

          <p className="text-slate-700 max-w-xl text-sm">
            {content.structureNote}
          </p>

          <div className="space-y-4">
            {content.days.map((d) => (
              <DayBlock key={d.day} {...d} />
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="pt-10 border-t border-amber-100 text-xs text-slate-500">
          {content.footer}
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
      <p className="mt-1 font-medium text-slate-900 text-sm">
        {value}
      </p>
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
          <p className="text-xs md:text-sm text-slate-700 mt-1.5">
            {text}
          </p>
        </div>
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
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-amber-300">
      <h3 className="font-semibold text-slate-900 text-sm md:text-[15px]">
        {day}
      </h3>
      <p className="text-xs md:text-sm text-slate-700 mt-1.5">
        {focus}
      </p>

      <ul className="mt-3 text-xs md:text-sm text-slate-700 space-y-1.5">
        <li>• Short reflective audio</li>
        <li>• One grounding prompt</li>
        <li>• Gentle integration practice</li>
      </ul>
    </div>
  );
}