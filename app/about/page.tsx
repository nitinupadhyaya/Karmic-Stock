'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, Sparkles, Users, Layers } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-16">

        {/* Top breadcrumb */}
<div className="text-xs md:text-sm text-slate-500 flex flex-col md:flex-row md:justify-between gap-2 md:gap-0">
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
              A modern healing lab that blends Indian Wisdom, CBT tools, and AI coaching
              to help users move through heartbreak and build emotional strength.
            </p>
          </div>
        </motion.section>

         {/* Dedication */}
         <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)] border border-amber-100/70 space-y-6"
        >
          <h3 className="font-serif text-xl md:text-2xl text-slate-900 font-bold tracking-tight">
            Dedication
          </h3>
          <p className="text-base md:text-lg text-slate-700 leading-relaxed space-y-4">
  The Relationships Lab is humbly dedicated to the memory of Dr. Sankata Prasad Upadhyaya, Shrimati Kanti Upadhyaya, Dr. Krishna Mohan Tripathi, Shrimati Lila Tripathi, and Namrata Upadhyaya.
  <br /><br />
  We carry forward your love, your strength, and the unseen guidance you continue to offer.
  <br /><br />
  This Lab is our offering to the Divine and to our ancestors, in whose grace we stand.
  <br /><br />
  Jai Siya Ram.
</p>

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
            In today&apos;s world, people are taught how to build careers, earn money, stay productive, 
            and compete — but almost no one is taught <strong>how to feel</strong>, 
            <strong> how to heal</strong>, or <strong>how to build healthy relationships</strong>.
            <br /><br />
            We learn mathematics and history in school, but not how to handle <em>heartbreak</em>. 
            We learn financial planning, but not <em>emotional planning</em>. We chase success in 
            the external world, while our inner world remains untrained and unexamined.
            <br /><br />
            <strong className="text-amber-600">Emotional education is missing</strong> from our schools, 
            workplaces, and even our homes.
            <br /><br />
            Most of us enter adulthood knowing how to manage a job — but not how to manage conflict, 
            rejection, attachment patterns, loss, fear of abandonment, or our deeper connection with ourselves.
            <br /><br />
            We have apps for fitness, productivity, languages, and wealth building — but almost nowhere do we 
            have a structured system for <strong>emotional healing, self-relationship, interpersonal wisdom, 
            and spiritual grounding</strong>.
            <br /><br />
            <strong className="text-slate-900">The Relationships Lab exists to fill this gap.</strong>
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
          <p className="text-base md:text-lg text-slate-700 leading-relaxed space-y-4">
            The Relationships Lab was born from two journeys that met with a shared purpose. 
            <strong> Nitin Upadhyaya</strong> comes from engineering and physics — teaching, researching, 
            and exploring the laws of the external world. <strong>Gurleen Khokhar</strong> comes from psychology 
            and spiritual healing — understanding the laws of the inner world.
            <br /><br />
            Both of us have lived through complex relationships, difficult emotional seasons, and moments of 
            rebuilding life from the ground up. These experiences shaped our empathy — and our commitment to 
            creating a structured yet compassionate system for emotional education.
            <br /><br />
            The Lab is our shared offering — where <strong>science meets spirituality</strong>, and where emotional 
            growth becomes accessible to anyone seeking clarity, resilience, and meaning.
          </p>
        </motion.section>

        {/* Timeline Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-[0_18px_60px_rgba(15,23,42,0.08)] border border-amber-100/70"
        >
          <h3 className="font-serif text-xl md:text-2xl text-slate-900 font-bold tracking-tight text-center mb-8">
            Our Journey
          </h3>

          <div className="grid md:grid-cols-4 gap-6">

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-3xl bg-amber-50 border border-amber-100 
              text-center space-y-3 shadow-sm"
            >
              <Sparkles className="mx-auto w-8 h-8 text-amber-600" />
              <p className="text-sm text-slate-700">
                We met when Nitin stayed as a guest at Gurleen&apos;s Airbnb — and a long conversation 
                on psychology and her podcast DeepTalks became the first seed of collaboration.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-3xl bg-amber-50 border border-amber-100 
              text-center space-y-3 shadow-sm"
            >
              <Users className="mx-auto w-8 h-8 text-amber-600" />
              <p className="text-sm text-slate-700">
                We built <strong>Dhun App</strong> — a platform connecting listeners with people 
                who needed to be heard.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-3xl bg-amber-50 border border-amber-100 
              text-center space-y-3 shadow-sm"
            >
              <Heart className="mx-auto w-8 h-8 text-amber-600" />
              <p className="text-sm text-slate-700">
                We realised the enormous lack of relationship education — and began a YouTube channel 
                sharing emotional tools and insights.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-3xl bg-amber-50 border border-amber-100 
              text-center space-y-3 shadow-sm"
            >
              <Layers className="mx-auto w-8 h-8 text-amber-600" />
              <p className="text-sm text-slate-700">
                Today, we combine Indian Knowledge Systems + Psychology + Tech to offer a deep, integrated 
                emotional healing system.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Back button */}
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
