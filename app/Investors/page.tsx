'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
//import { Heart, Sparkles, Users, Layers } from 'lucide-react';
import {CheckCircleIcon } from '@heroicons/react/24/outline';

export default function Investors() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-16">

        {/* Top breadcrumb */}
<div className="text-xs md:text-sm text-slate-500 flex flex-col md:flex-row md:justify-between gap-2 md:gap-0">
  <span>The Relationships Lab</span>
  <span>Built in India · Indian Knowledge Systems + Modern Psychology</span>
</div>


        {/* Hero */}
        {/* ANGEL INVESTORS SECTION */}
      <section className="py-20 lg:py-24 px-6 lg:px-12 bg-gradient-to-r from-emerald-50/50 via-white/80 to-amber-50/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 lg:mb-20"
          >
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-emerald-200 px-6 py-3 rounded-full text-lg font-bold text-emerald-800 shadow-lg backdrop-blur-sm mb-6">
              <CheckCircleIcon className="w-6 h-6 mr-3" />
              🙏 Angel Investors
            </div>
            <h3 className="font-serif text-3xl lg:text-4xl xl:text-5xl text-slate-900 font-black tracking-tight mb-4">
              Powered by Visionaries
            </h3>
            <p className="text-xl lg:text-2xl text-slate-700 font-medium leading-relaxed max-w-3xl mx-auto">
              Grateful to these angel investors for fueling our mission.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {/* Investor 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-emerald-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center text-3xl font-bold text-white group-hover:scale-110 transition-transform">
                  SR
                </div>
                <h4 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-emerald-700">
                  Srinath Reddy
                </h4>
                {/*<p className="text-emerald-700 font-bold text-lg mb-4">₹5L</p>*/}
                <p className="text-sm text-slate-600 font-medium">Senior Technologist @ Meta</p>
              </div>
            </motion.div>

            {/* Investor 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative bg-white/90 backdrop-blur-xl border border-amber-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center text-3xl font-bold text-white group-hover:scale-110 transition-transform">
                  PS
                </div>
                <h4 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-amber-700">
                  PS Upadhyaya
                </h4>
                {/*<p className="text-amber-700 font-bold text-lg mb-4">₹3L</p> */}
                <p className="text-sm text-slate-600 font-medium">Angel Investor</p>
              </div>
            </motion.div>

            {/* Investor 3 
            <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative bg-white/90 backdrop-blur-xl border border-rose-100/50 shadow-xl hover:shadow-3xl rounded-3xl p-8 lg:p-10 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-50/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-rose-400 to-pink-500 rounded-3xl mx-auto mb-6 shadow-2xl flex items-center justify-center text-3xl font-bold text-white group-hover:scale-110 transition-transform">
              GK
            </div>
            <h4 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-rose-700">
            Gurleen Khokhar
            </h4>
            <p className="text-sm text-slate-600 font-medium">Psychologist and Spiritual Healer</p>
            </div>
          </motion.div>
           */}

            {/* Add More Investors Here 
            <div className="md:col-span-2 lg:col-span-3 text-center py-12">
              <p className="text-lg text-slate-600 font-medium italic font-serif">
                More angels joining daily to make healing accessible to everyone.
              </p>
            </div>
            */}
          </div>
        </div>
      </section>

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
