"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const OPTIONS = [
  "My thoughts start spiraling",
  "My body reacts first",
  "I shut down emotionally",
  "I feel overwhelmed but can't explain why",
];

export default function TriggerTeaser() {
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  return (
    <section className="relative w-full max-w-5xl mx-auto mt-20 px-4 sm:px-6 lg:px-8">
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-emerald-200/30 to-rose-200/30 rounded-full blur-xl animate-pulse" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-tr from-rose-200/20 to-emerald-200/20 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
      </div>

      {/* Main Container */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative bg-white/70 backdrop-blur-xl rounded-3xl lg:rounded-[3rem] border-4 border-gradient-to-r from-emerald-200/60 via-white/40 to-rose-200/60 shadow-2xl lg:shadow-3xl overflow-hidden p-8 sm:p-12 lg:p-16 xl:p-20"
      >
        {/* Decorative Hearts */}
        <div className="absolute top-8 right-8 text-emerald-300/60 text-4xl lg:text-5xl opacity-50 animate-bounce">
          <Heart />
        </div>
        <div className="absolute bottom-12 left-12 text-rose-300/50 text-3xl lg:text-4xl opacity-40 animate-pulse [animation-delay:1.5s]">
          <Sparkles />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center space-y-8 lg:space-y-10">
          {/* Prompt */}
          <div className="space-y-3">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100/80 to-amber-100/70 px-6 py-3 rounded-2xl backdrop-blur-sm border border-emerald-200/50 shadow-lg mx-auto max-w-max"
            >
              <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-rose-400 rounded-full shadow-md" />
              <span className="text-sm font-semibold text-emerald-800 tracking-wide uppercase">
                    Gentle Check-in
            </span>
            </motion.div>
            
            <h2 className="text-xl sm:text-2xl lg:text-2xl xl:text-3xl font-serif font-bold bg-gradient-to-r text-slate-900 bg-clip-text text-transparent leading-tight">
              When something emotionally intense happens,
            </h2>
            <p className="text-xl sm:text-2xl lg:text-2xl font-serif text-slate-700/90 leading-relaxed max-w-2xl mx-auto">
              What do you notice <span className="font-semibold text-emerald-700">about yourself</span>?
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 max-w-4xl mx-auto">
  {OPTIONS.map((option, index) => (
    <motion.button
  key={option}
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3 + index * 0.08 }}
  whileHover={{ 
    scale: 1.015, 
    y: -2,
    boxShadow: "0 10px 24px rgba(16, 185, 129, 0.15)"
  }}
  whileTap={{ scale: 0.98 }}
  onClick={() => setSelected(option)}
  className={`
    group relative w-full max-w-full
    rounded-2xl lg:rounded-[2rem]
    border-2 sm:border-3 transition-all duration-300 overflow-hidden
    backdrop-blur-xl
    px-4 sm:px-6 lg:px-8 py-5 lg:py-6
    text-left font-medium text-sm sm:text-base lg:text-lg
    leading-relaxed hyphens-auto break-words
    bg-white/90 text-slate-800

    ${selected === option 
      ? `
        border-emerald-300
        bg-gradient-to-br from-emerald-50/80 to-amber-50/70
        shadow-lg shadow-emerald-200/30
      `
      : `
        border-slate-200/80
        hover:border-emerald-200
        shadow-md hover:shadow-lg
      `
    }

    before:absolute before:inset-0 before:rounded-2xl
    before:bg-gradient-to-br before:from-emerald-100/40 before:to-amber-100/30
    before:opacity-0 before:group-hover:opacity-100
    before:transition-opacity before:duration-500
  `}
>
  <span className="relative z-10 block pr-8 sm:pr-0">
    {option}
  </span>

  {/* Checkmark */}
  <div
    className={`
      absolute top-3 sm:top-4 right-3 sm:right-4
      w-5 h-5 sm:w-6 sm:h-6
      rounded-full flex items-center justify-center
      transition-all duration-300
      ${selected === option
        ? 'bg-emerald-400 text-white opacity-100 shadow-sm'
        : 'bg-emerald-300/80 text-white opacity-0 group-hover:opacity-100'
      }
    `}
  >
    <span className="text-xs font-semibold leading-none">✓</span>
  </div>
</motion.button>
  ))}
</div>

          {/* Reveal Card */}
          <AnimatePresence>
            {selected && (
<motion.div
  initial={{ opacity: 0, scale: 0.95, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  exit={{ opacity: 0, scale: 0.95 }}
  className="bg-white/95 backdrop-blur-lg rounded-2xl lg:rounded-[2.5rem] border-2 border-emerald-200/70 shadow-xl p-5 sm:p-6 lg:p-8 max-w-[92vw] sm:max-w-2xl lg:max-w-3xl mx-auto overflow-visible"
>
  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/3 to-rose-400/3" />
  
  <div className="relative z-10 space-y-4 sm:space-y-5 lg:space-y-6 text-center px-1 sm:px-3">
    <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-emerald-400/15 to-rose-400/15 rounded-2xl border-2 border-white/60 shadow-lg mx-auto">
      <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-rose-200" />
    </div>
    
    <div className="space-y-2 max-w-lg mx-auto">
      <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-serif font-bold bg-gradient-to-r from-emerald-700 via-slate-900 to-rose-700 bg-clip-text text-transparent leading-normal sm:leading-tight break-words hyphens-auto tracking-tight[-0.015em] line-clamp-none [-webkit-line-clamp:unset] px-1 mx-auto">
        Interesting!
      </h3>
      <p className="text-sm sm:text-base lg:text-lg xl:text-xl font-serif text-slate-800/95 leading-relaxed max-w-full break-words hyphens-auto px-1">
  <span className="font-semibold block">
    Know more about your triggers
  </span>
  <span>
    — along with a{" "}
    <span className="text-emerald-700 font-bold">30-second fix?</span>
  </span>
</p>
    </div>
                 <motion.button
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  onClick={() => router.push("/Trigger")}
  className="
    mx-auto block w-full max-w-[88vw] sm:max-w-sm
    inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2
    bg-gradient-to-r from-emerald-500 via-emerald-500 to-amber-400
    hover:from-emerald-600 hover:via-emerald-600 hover:to-amber-500
    text-white font-serif font-bold text-center sm:text-left
    px-3.5 sm:px-5 lg:px-8 py-3 sm:py-3.5 lg:py-4.5
    rounded-2xl lg:rounded-[2.5rem]
    shadow-lg hover:shadow-xl
    text-xs sm:text-sm lg:text-base xl:text-lg
    backdrop-blur-sm border-2 sm:border-3 sm:border-4 border-white/30
    transition-all duration-300
    min-h-[44px] sm:min-h-[48px] touch-manipulation active:scale-[0.96]
    whitespace-normal break-words hyphens-auto leading-snug tracking-tight
  "
>
  <Sparkles className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 flex-shrink-0 mb-1 sm:mb-0" />
  <span>Discover My Trigger Pattern</span>
</motion.button>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
