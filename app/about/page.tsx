'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Sparkles, Users, Layers } from 'lucide-react';
import { Linkedin } from "lucide-react";


export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-16">

        {/* Top breadcrumb */}
        <div className="text-xs md:text-sm text-slate-500 flex flex-col md:flex-row md:justify-between gap-2">
          <span>The Relationships Lab</span>
          <span>Built in India · Indian Knowledge Systems + Modern Psychology</span>
        </div>

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_24px_80px_rgba(15,23,42,0.12)] border border-amber-100/70 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-20 w-64 h-64 bg-amber-200/25 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-24 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl" />

          <div className="relative z-10 space-y-6 text-center">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              About The Relationships Lab
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              A modern healing lab that blends Indian wisdom, cognitive psychology,
              and structured reflection to help people move through emotional pain
              with clarity and steadiness.
            </p>
          </div>
        </motion.section>

        {/* Why this lab exists */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)] border border-amber-100/70 space-y-6"
        >
          <h2 className="font-serif text-2xl md:text-3xl text-slate-900 font-bold tracking-tight">
            Why this lab exists
          </h2>

          <p className="text-base md:text-lg text-slate-700 leading-relaxed">
            In today&apos;s world, people are taught how to build careers, earn money,
            and stay productive — but almost no one is taught how to
            <strong> feel</strong>, <strong>heal</strong>, or
            <strong> build emotionally healthy relationships</strong>.
            <br /><br />
            We learn mathematics and history in school, but not how to handle heartbreak.
            We learn financial planning, but not emotional planning.
            <br /><br />
            <strong className="text-amber-600">Emotional education is missing </strong>
            from our schools, workplaces, and homes.
            <br /><br />
            The Relationships Lab exists to offer structured, compassionate pathways
            for emotional clarity — without overwhelm, judgement, or pressure to
            “fix yourself.”
          </p>
        </motion.section>

        {/* Founder Story */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)] border border-amber-100/70 space-y-6"
        >
          <h3 className="font-serif text-xl md:text-2xl text-slate-900 font-bold tracking-tight">
            Who is behind it
          </h3>

          <p className="text-base md:text-lg text-slate-700 leading-relaxed">
            The Relationships Lab was born from two journeys that met with a shared purpose.
            <strong> Nitin Upadhyaya</strong> comes from science, engineering, and education —
            exploring how complex systems behave and how clarity emerges from structure.
            <strong> Gurleen Khokhar</strong> comes from psychology and spiritual practice —
            working deeply with emotional pain, presence, and inner healing.
            <br /><br />
            Both of us have lived through difficult relationships, emotional upheavals,
            and periods of rebuilding life from the ground up.
            <br /><br />
            This lab is our shared offering — where science meets spirituality,
            and emotional growth becomes accessible, gentle, and grounded.
          </p>
        </motion.section>

        {/* People Behind the Lab */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)] border border-amber-100/70 space-y-10"
        >
          <h3 className="font-serif text-xl md:text-2xl text-slate-900 font-bold tracking-tight text-center">
            The people behind the lab
          </h3>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Gurleen */}
<div className="bg-rose-50/60 rounded-3xl p-6 border border-rose-100 space-y-4">
  <div className="flex items-center gap-4">
    <div className="relative w-20 h-20 rounded-full overflow-hidden border border-rose-200 bg-rose-100">
      <Image src="/Gurleen.jpeg" alt="Gurleen Khokhar" fill className="object-cover" />
    </div>
    <div>
      <p className="font-semibold text-slate-900">Gurleen Khokhar</p>
      <p className="text-xs text-slate-600">
        Counsellor · Emotional Educator · Spiritual Healing Practitioner
      </p>
      <a
    href="https://www.linkedin.com/in/gurlleen-khhokhr-77499618/" // replace with real URL
    target="_blank"
    rel="noopener noreferrer"
    className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 transition"
  >
    <Linkedin className="w-3.5 h-3.5" />
    <span className="text-xs">View professional background</span>
  </a>
    </div>
  </div>

  <p className="text-sm text-slate-700 leading-relaxed">
  Gurleen works at the heart of emotional healing — offering one-to-one counselling,
  spiritual guidance, and emotionally safe spaces for deep inner work. Alongside her
  formal qualifications as a counsellor and educator, her practice is rooted in lived
  responsibility and long-term caregiving.
  <br /><br />
  Through her childhood years of supporting a close family member through deep emotional and psychological
  challenges, Gurleen developed a grounded spiritual approach that emphasizes presence,
  steadiness, and compassionate strength. These experiences shaped her ability to sit with
  pain without urgency — and to guide others with patience and care.
  <br /><br />
  She is also a widely appreciated talk-show host, known for holding honest, humane
  conversations around emotional pain, relationships, and healing. At The Relationships Lab,
  she anchors the work in emotional safety, attuned listening, and the human warmth that makes
  healing possible.
</p>

</div>


            {/* Nitin */}
<div className="bg-amber-50/60 rounded-3xl p-6 border border-amber-100 space-y-4">
  <div className="flex items-center gap-4">
    <div className="relative w-20 h-20 rounded-full overflow-hidden border border-amber-200 bg-amber-100">
      <Image src="/Nitin.jpeg" alt="Nitin Upadhyaya" fill className="object-cover" />
    </div>
    <div>
      <p className="font-semibold text-slate-900">Dr. Nitin Upadhyaya</p>
      <p className="text-xs text-slate-600">
        Emotional Learning Architect · Systems Designer · Educator
      </p>
      <a
    href="https://www.linkedin.com/in/nitin-upadhyay-565797112/" // replace with real URL
    target="_blank"
    rel="noopener noreferrer"
    className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 transition"
  >
    <Linkedin className="w-3.5 h-3.5" />
     <span className="text-xs">View professional background</span>
  </a>
    </div>
  </div>

  <p className="text-sm text-slate-700 leading-relaxed">
    Dr. Nitin designs the structure beneath emotional growth. With over a decade of experience
    in higher education teaching mathematics, physics, and systems thinking, his work focuses
    on translating emotional and relational complexity into clear, learnable frameworks.
    <br /><br />
    At The Relationships Lab, he develops the learning architecture, reflection flows, and
    technology stack — drawing deeply from classical Indian texts alongside modern cognitive
    and behavioral science. His emphasis is on calm, achievable progress: helping people move
    from confusion to clarity through small, grounded steps.
    <br /><br />
    His guiding belief is that emotional understanding is not abstract — it can be designed,
    practiced, and integrated into daily life.
  </p>
</div>

            
              

          </div>
        </motion.section>

        {/* Journey */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)] border border-amber-100/70"
        >
          <h3 className="font-serif text-xl md:text-2xl text-slate-900 font-bold tracking-tight text-center mb-8">
            Our journey
          </h3>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-amber-50 border border-amber-100 text-center space-y-3 shadow-sm">
              <Sparkles className="mx-auto w-8 h-8 text-amber-600" />
              <p className="text-sm text-slate-700">
                A long conversation on psychology, science, and inner life became
                the first seed of collaboration.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-amber-50 border border-amber-100 text-center space-y-3 shadow-sm">
              <Users className="mx-auto w-8 h-8 text-amber-600" />
              <p className="text-sm text-slate-700">
                We built platforms centered on listening, presence, and being heard.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-amber-50 border border-amber-100 text-center space-y-3 shadow-sm">
              <Heart className="mx-auto w-8 h-8 text-amber-600" />
              <p className="text-sm text-slate-700">
                We saw the urgent need for emotional education beyond crisis and diagnosis.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-amber-50 border border-amber-100 text-center space-y-3 shadow-sm">
              <Layers className="mx-auto w-8 h-8 text-amber-600" />
              <p className="text-sm text-slate-700">
                Today, we integrate psychology, Indian wisdom, and technology
                into a calm, structured healing lab.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Back */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex px-8 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500
            text-white rounded-3xl font-serif font-bold text-sm md:text-base shadow-2xl
            hover:shadow-3xl hover:scale-[1.03] transition"
          >
            Back to Recovery Lab
          </Link>
        </div>
      </div>
    </div>
  );
}
