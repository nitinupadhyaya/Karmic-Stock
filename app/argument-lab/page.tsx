'use client'

import { motion } from "framer-motion"

const ladder = [
  {
    title: "Trigger",
    text: "A comment or situation touches a sensitive emotional point."
  },
  {
    title: "Interpretation",
    text: "We assign meaning: 'they don't respect me' or 'they always do this'."
  },
  {
    title: "Emotional Surge",
    text: "Anger, hurt, or fear rises rapidly before we become aware."
  },
  {
    title: "Reaction",
    text: "Tone sharpens, accusations begin, and the conversation becomes defensive."
  },
  {
    title: "Escalation Loop",
    text: "Both people defend themselves and the conflict spirals."
  }
]

const steps = [
  "Interested in the Argument Lab session",
  "Send us a WhatsApp message",
  "Our expert understands your situation",
  "We schedule a tailored session",
  "Join the guided Zoom practice"
]

export default function ArgumentLabPage() {

  return (

    <main className="bg-gradient-to-b from-white via-amber-50 to-white min-h-screen">

      {/* HERO */}

      <section className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">

        <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6">
          The Argument Escalation Ladder
        </h1>

        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Most arguments escalate in predictable stages.
          When we recognise these stages, we can pause
          before the conflict spirals.
        </p>

      </section>

      {/* VERTICAL LADDER */}

      <section className="max-w-3xl mx-auto px-6 py-20 relative">

        {/* vertical spine */}

        <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-amber-200" />

        <div className="space-y-16">

          {ladder.map((stage, i) => (

            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative pl-16"
            >

              {/* ladder dot */}

              <div className="absolute left-0 top-2 w-12 h-12 rounded-full bg-amber-500 text-white flex items-center justify-center font-semibold shadow">

                {i + 1}

              </div>

              <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">

                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {stage.title}
                </h3>

                <p className="text-slate-600">
                  {stage.text}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </section>

      {/* SESSION EXPLANATION */}

      <section className="max-w-4xl mx-auto px-6 py-16 text-center">

        <h2 className="text-3xl font-serif text-slate-900 mb-6">
          What Happens in the Argument Lab
        </h2>

        <p className="text-slate-600 max-w-2xl mx-auto mb-12">
          In this guided session we simulate common conflict situations
          and practice techniques to pause escalation,
          recognise emotional triggers,
          and respond with clarity.
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-left">

          <div className="bg-white rounded-xl shadow p-6">

            <h4 className="font-semibold mb-2">
              Identify the Pattern
            </h4>

            <p className="text-slate-600">
              Understand the triggers that repeatedly create conflict.
            </p>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h4 className="font-semibold mb-2">
              Practice De-Escalation
            </h4>

            <p className="text-slate-600">
              Learn phrases and pauses that prevent arguments from spiraling.
            </p>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h4 className="font-semibold mb-2">
              Build Awareness
            </h4>

            <p className="text-slate-600">
              Develop the ability to respond calmly even during emotional moments.
            </p>

          </div>

        </div>

      </section>

      {/* BOOKING FLOW */}

      <section className="max-w-5xl mx-auto px-6 py-20">

        <h2 className="text-3xl font-serif text-center mb-14 text-slate-900">
          How the Session Works
        </h2>

        <div className="grid md:grid-cols-5 gap-6">

          {steps.map((step, i) => (

            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow p-5 text-center border border-slate-100"
            >

              <div className="text-sm font-semibold text-amber-600 mb-2">
                Step {i + 1}
              </div>

              <p className="text-sm text-slate-600">
                {step}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* WHATSAPP CTA */}

      <section className="text-center pb-24 px-6">

        <p className="text-slate-600 mb-6 max-w-xl mx-auto">
          Most arguments escalate within seconds.
          Practicing awareness before that moment
          can transform the entire conversation.
        </p>

        <a
          href="https://wa.me/919540964715?text=Know%20more%20about%20the%20simulated%20session"
          target="_blank"
          className="inline-block px-10 py-4 rounded-2xl bg-green-500 text-white font-semibold shadow-lg hover:bg-green-600 transition"
        >

          Message Us on WhatsApp

        </a>

      </section>

    </main>

  )
}