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
              className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100/80 to-rose-100/80 px-6 py-3 rounded-2xl backdrop-blur-sm border border-emerald-200/50 shadow-lg mx-auto max-w-max"
            >
              <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-rose-400 rounded-full shadow-md" />
              <span className="text-sm font-semibold text-emerald-800 tracking-wide uppercase">Quick Insight</span>
            </motion.div>
            
            <h2 className="text-xl sm:text-2xl lg:text-2xl xl:text-3xl font-serif font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent leading-tight">
              When something emotionally intense happens,
            </h2>
            <p className="text-xl sm:text-2xl lg:text-2xl font-serif text-slate-700/90 leading-relaxed max-w-2xl mx-auto">
              What do you notice <span className="font-semibold text-emerald-700">about yourself</span>?
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 lg:gap-6 max-w-4xl mx-auto">
            {OPTIONS.map((option, index) => (
              <motion.button
                key={option}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.04, 
                  y: -8,
                  boxShadow: "0 20px 40px rgba(16, 185, 129, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelected(option)}
                className={`
                  group relative rounded-3xl lg:rounded-[2rem]
                  border-4 transition-all duration-300 overflow-hidden
                  bg-white/90 backdrop-blur-xl shadow-xl hover:shadow-2xl
                  px-6 sm:px-8 lg:px-10 py-6 lg:py-8 text-left
                  font-semibold text-base sm:text-lg lg:text-xl leading-relaxed
                  hover:border-emerald-300/80
                  ${selected === option 
                    ? 'border-emerald-400/90 bg-gradient-to-br from-emerald-50/90 to-rose-50/70 shadow-emerald-500/25 shadow-2xl scale-[1.02]' 
                    : 'border-emerald-200/60 hover:border-emerald-300/70'
                  }
                  before:absolute before:-inset-2 before:rounded-3xl before:bg-gradient-to-r 
                  before:from-emerald-400/20 before:to-rose-400/20 before:opacity-0 
                  before:group-hover:opacity-100 before:transition-all before:duration-500 before:blur-sm
                `}
              >
                <span className="relative z-10">{option}</span>
                {selected === option && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400/80 to-rose-400/80 rounded-3xl blur-sm opacity-75"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
                <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-emerald-400/90 group-hover:bg-emerald-500 shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all ml-auto">
                  <span className="text-white text-xs font-bold">✓</span>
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
                className="bg-white/90 backdrop-blur-2xl rounded-3xl lg:rounded-[2.5rem] border border-emerald-200/60 shadow-2xl p-8 lg:p-10 xl:p-12 overflow-hidden relative max-w-3xl mx-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-rose-400/5" />
                
                <div className="relative z-10 space-y-6 lg:space-y-8 text-center">
                  <div className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-emerald-400/20 to-rose-400/20 rounded-3xl backdrop-blur-sm border-4 border-white/50 shadow-xl mx-auto">
                    <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-500" />
                  </div>
                  
                  <div className="space-y-4 max-w-2xl mx-auto">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold bg-gradient-to-r from-emerald-700 via-slate-900 to-rose-700 bg-clip-text text-transparent leading-tight">
                      Interesting!
                    </h3>
                    <p className="text-lg sm:text-xl lg:text-2xl font-serif text-slate-800/95 leading-relaxed">
                      <span className="font-semibold">Would you like to better understand this reaction pattern</span> — along with a{' '}
                      <span className="text-emerald-700 font-bold">30-second fix?</span>.
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => router.push("/Trigger")}
                    className="
                      mx-auto block
                      inline-flex items-center gap-3
                      bg-gradient-to-r from-emerald-500 via-emerald-600 to-rose-500
                      hover:from-emerald-600 hover:via-emerald-700 hover:to-rose-600
                      text-white font-serif font-bold
                      px-8 sm:px-10 lg:px-12 py-5 lg:py-6
                      rounded-3xl lg:rounded-[2.5rem]
                      shadow-2xl hover:shadow-3xl
                      text-lg sm:text-xl lg:text-2xl
                      backdrop-blur-sm border-4 border-white/30
                      transition-all duration-300
                    "
                  >
                    <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
                    Discover My Trigger Pattern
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
