'use client'

import { motion } from 'framer-motion'
import InkPath from './InkPath'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAF9F6]">

      {/* warm paper glow */}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-amber-100/20 blur-3xl" />
      </div>

      {/* Ghost memories */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.18 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="absolute left-[12%] top-[28%] hidden lg:block"
      >
        <div className="rotate-[-7deg] rounded-md bg-[#F4EEE4] px-5 py-4 shadow-md">
          <p className="font-serif text-sm text-neutral-500">
            Summer Rain...
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.14 }}
        transition={{ delay: 2, duration: 2 }}
        className="absolute right-[14%] top-[46%] hidden lg:block"
      >
        <div className="rotate-[5deg] rounded-md bg-[#F4EEE4] px-6 py-5 shadow-md">
          <p className="font-serif text-sm text-neutral-500">
            Waiting outside school...
          </p>
        </div>
      </motion.div>

      {/* Hero */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-8 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-20 uppercase tracking-[0.45em] text-[12px] text-neutral-400"
        >
          A PLACE THAT REMEMBERS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="
            font-serif
            text-[72px]
            leading-[0.95]
            tracking-[-0.05em]
            text-neutral-900
            md:text-[120px]
          "
        >
          Every life
          <br />
          has chapters.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .7 }}
          className="
            mt-16
            max-w-xl
            text-2xl
            leading-relaxed
            text-neutral-500
          "
        >
          Most of us are too busy living them
          <br />
          to stop and read them.
        </motion.p>

      </div>

      {/* Ink Path */}

      <InkPath />

      {/* Bottom invitation */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center"
      >
        <div className="h-16 w-px bg-neutral-300 mx-auto mb-6" />

        <p className="font-serif italic text-xl text-neutral-400">
          Leave one memory.
        </p>

        <p className="mt-2 text-sm tracking-[0.25em] uppercase text-neutral-400">
          We'll remember where you left it.
        </p>

      </motion.div>

    </section>
  )
}