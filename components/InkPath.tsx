'use client'

import { motion } from 'framer-motion'

export default function InkPath() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">

      <svg
        className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-[280px]"
        viewBox="0 0 280 1200"
        fill="none"
      >
        {/* Starting ink drop */}

        <motion.circle
          cx="140"
          cy="120"
          r="4"
          fill="#6B625A"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        {/* Hand-drawn path */}

        <motion.path
          d="
            M140 120
            C148 170,165 205,155 255
            C148 305,120 340,128 395
            C138 450,175 495,165 560
            C152 630,125 690,145 760
          "
          stroke="#f4790e"
          //stroke="#6B625A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 2.6,
            ease: 'easeOut'
          }}
        />

        {/* Ink drops */}

        <motion.circle
          cx="155"
          cy="255"
          r="5"
          fill="#6B625A"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.9,
            duration: 0.4
          }}
        />

        <motion.circle
          cx="128"
          cy="395"
          r="3.5"
          fill="#6B625A"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 1.4,
            duration: 0.4
          }}
        />

        <motion.circle
          cx="165"
          cy="560"
          r="4.5"
          fill="#6B625A"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 2.0,
            duration: 0.4
          }}
        />

      </svg>

    </div>
  )
}