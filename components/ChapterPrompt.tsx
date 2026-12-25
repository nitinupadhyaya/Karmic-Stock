'use client'

import { motion } from 'framer-motion'

export default function ChapterPrompt() {
  return (
    <section className="min-h-screen bg-[#FAF9F6] flex items-center">

      <div className="mx-auto w-full max-w-3xl px-8">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
            Begin
          </p>

          <h2 className="mt-8 font-serif text-4xl leading-tight text-neutral-900 md:text-6xl">
            Complete one sentence.
          </h2>

          <p className="mt-8 text-xl text-neutral-500">
            Right now, I think I'm in the chapter where...
          </p>

          <textarea
            rows={5}
            placeholder="...I'm learning to let go."
            className="
              mt-10
              w-full
              resize-none
              border-0
              border-b
              border-neutral-300
              bg-transparent
              py-6
              text-2xl
              leading-10
              text-neutral-800
              placeholder:text-neutral-300
              focus:border-neutral-900
              focus:outline-none
            "
          />

          <div className="mt-12 flex items-center justify-between">

            <p className="text-sm text-neutral-400">
              No one else can see this.
            </p>

            <button
              className="
                rounded-full
                border
                border-neutral-900
                px-8
                py-4
                text-sm
                transition
                hover:bg-neutral-900
                hover:text-white
              "
            >
              Continue →
            </button>

          </div>

        </motion.div>

      </div>

    </section>
  )
}