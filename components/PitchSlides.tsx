"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// ... continue with Recharts imports

import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, CartesianGrid, Cell  // ✅ Add Cell
} from 'recharts';


// ✅ ADD THESE TYPES TO FIX ALL ERRORS
type MarketGrowthData = {
  year: string;
  global: number;
  india: number;
};

type RevenueData = {
  name: string;
  value: number;
};

type TooltipPayload = {
  name?: string;
  value: number;
  dataKey?: string;
  payload: MarketGrowthData | RevenueData;
  color?: string;
};

type TooltipProps = {
  active?: any;
  payload?: TooltipPayload[];
  label?: string;
};

/* ---------- DATA ---------- */

const marketGrowth = [
  { year: '2024', global: 7.5, india: 0.5 },
  { year: '2026', global: 11, india: 0.8 },
  { year: '2030', global: 17.5, india: 1.4 },
];

const competitorMatrix = [
  { name: 'Calm', meditation: '✔', reflection: '✖', cultural: '✖', ai: '✖' },
  { name: 'Headspace', meditation: '✔', reflection: '✖', cultural: '✖', ai: '✖' },
  { name: 'Wysa', meditation: '✔', reflection: '△', cultural: '✖', ai: '✔' },
  { name: 'Talkspace', meditation: '✖', reflection: '✖', cultural: '✖', ai: '✖' },
  { name: 'The Relationships Lab', meditation: '✔', reflection: '✔', cultural: '✔', ai: '✔' },
];

const revenueData = [
  { name: '7-Day Kits', value: 40 },
  { name: 'Explain AI', value: 20 },
  { name: '1-1 Counselling', value: 30 },
  { name: 'Future Subscriptions', value: 10 },
];


// ✅ COLORS for multi-colored bars
const COLORS = ['#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

// ✅ Revenue-specific Tooltip

const RevenueTooltip: React.FC<TooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 border border-slate-700 p-3 rounded-lg backdrop-blur-sm shadow-xl">
        {/*<p className="font-bold text-slate-200 mb-2">{payload[0].payload.name}</p>*/}
        <p className="text-blue-400"><strong>₹{payload[0].value} Cr Expected</strong></p>
      </div>
    );
  }
  return null;
};


/* ---------- CUSTOM TOOLTIP ---------- */

// Market Growth Chart Tooltip (replace the existing one)
const CustomMarketTooltip: React.FC<TooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 border border-slate-700 p-3 rounded-lg backdrop-blur-sm shadow-xl">
        <p className="font-bold text-slate-200 mb-2">{`Year: ${label}`}</p>
        <p className="text-cyan-400"><strong>Global:</strong> ${payload[0].value}B</p>
        <p className="text-emerald-400"><strong>India:</strong> ${payload[1].value}B</p>
      </div>
    );
  }
  return null;
};

// Revenue Bar Chart Tooltip  
// ✅ FIXED Revenue Tooltip - Type-safe
const CustomRevenueTooltip: React.FC<TooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length && 'name' in payload[0].payload) {
    const revenueData = payload[0].payload as RevenueData;
    return (
      <div className="bg-slate-900/95 border border-slate-700 p-3 rounded-lg backdrop-blur-sm shadow-xl">
        <p className="font-bold text-slate-200 mb-2">{revenueData.name}</p>
        <p className="text-blue-400"><strong>₹{revenueData.value} Cr Expected</strong></p>
      </div>
    );
  }
  return null;
};


/* ---------- SLIDES ---------- */

const slides = [
  {
    title: 'The Problem',
    content: (
      <div className="max-w-3xl space-y-6">
        <p className="text-2xl font-light opacity-90 leading-relaxed">
          Millions struggle with emotional overload, relationship stress,
          and lack of accessible, culturally resonant support.
        </p>
        <ul className="space-y-3 text-lg opacity-80">
          <li className="flex items-start gap-3">
            <span className="text-cyan-400 font-bold mt-1">•</span>
            <span>Traditional therapy is expensive & stigmatized in India</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-cyan-400 font-bold mt-1">•</span>
            <span>Meditation apps lack emotional context and personalization</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-cyan-400 font-bold mt-1">•</span>
            <span>Western psychology models don't fully resonate with Indian values</span>
          </li>
        </ul>
      </div>
    ),
  },

  // Market Growth Slide (updated)
{
  title: 'Market Opportunity',
  content: (
    <div className="w-full h-[60vh] space-y-6">
      <ResponsiveContainer width="100%" height={450}>
        <LineChart data={marketGrowth}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 15%)" />
          <XAxis dataKey="year" stroke="hsl(220 20% 70%)" fontSize={14} />
          <YAxis unit="$B" stroke="hsl(220 20% 70%)" fontSize={14} />
          <Tooltip content={<CustomMarketTooltip />} />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="global" 
            stroke="#06b6d4" 
            strokeWidth={4}
            dot={{ fill: '#06b6d4', strokeWidth: 2 }}
            name="Global Market"
          />
          <Line 
            type="monotone" 
            dataKey="india" 
            stroke="#10b981" 
            strokeWidth={4}
            dot={{ fill: '#10b981', strokeWidth: 2 }}
            name="India Market"
          />
        </LineChart>
      </ResponsiveContainer>
      
      {/* ✅ CAGR Cards */}
      <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 p-4 rounded-xl">
          <h4 className="text-2xl font-bold text-cyan-400">14.6% CAGR</h4>
          <p className="text-cyan-200">$7.5B → $17.5B (Global)</p>
        </div>
        <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/30 p-4 rounded-xl">
          <h4 className="text-2xl font-bold text-emerald-400">18.5% CAGR</h4>
          <p className="text-emerald-200">$0.5B → $1.4B (India)</p>
        </div>
      </div>
      
      <p className="text-center text-sm opacity-70">
        Source: Grand View Research 2024 [web:1][web:2]
      </p>
    </div>
  ),
},

// Revenue Model Slide (updated)
{
  title: 'Revenue Model',
  content: (
    <div className="w-full h-[60vh] space-y-6">
      <ResponsiveContainer width="100%" height={450}>
        <BarChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 15%)" />
          <XAxis dataKey="name" angle={-45} height={80} stroke="hsl(220 20% 70%)" fontSize={12} />
          <YAxis unit="₹ Cr" stroke="hsl(220 20% 70%)" />
          <Tooltip content={<CustomRevenueTooltip />} />
          <Legend />
          <Bar dataKey="value" fill="#06b6d4" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  ),
},


  {
    title: 'Market Size & Forecast',
    content: (
      <div className="max-w-4xl">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-800/50 border-b-2 border-cyan-400/30">
              <th className="p-4 text-left font-semibold">Market</th>
              <th className="p-4 text-center font-semibold">2024</th>
              <th className="p-4 text-center font-semibold">2030</th>
              <th className="p-4 text-center font-semibold">CAGR</th>
              <th className="p-4 text-center font-semibold">Growth</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-700 hover:bg-slate-800/30 transition">
              <td className="p-4">Global Mental Health Apps</td>
              <td className="p-4 text-center font-semibold">$7.5B</td>
              <td className="p-4 text-center font-semibold">$17.5B</td>
              <td className="p-4 text-center text-cyan-400 font-semibold">14.6%</td>
              <td className="p-4 text-center text-emerald-400 font-semibold">+133%</td>
            </tr>
            <tr className="bg-cyan-950/20 hover:bg-cyan-950/40 transition border-b border-slate-700">
              <td className="p-4 font-medium">India Mental Health Apps</td>
              <td className="p-4 text-center font-semibold">$0.5B</td>
              <td className="p-4 text-center font-semibold">$1.4B</td>
              <td className="p-4 text-center text-cyan-300 font-semibold">18.5%</td>
              <td className="p-4 text-center text-emerald-300 font-semibold">+180%</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-6 text-xs text-slate-400">
          Note: India's faster growth (18.5% vs 14.6%) reflects untapped market potential and increasing smartphone penetration
        </p>
      </div>
    ),
  },

  {
    title: 'Competitive Positioning',
    content: (
      <div className="max-w-5xl overflow-x-auto">
        <table className="w-full border-collapse text-center">
          <thead>
            <tr className="bg-slate-800/50 border-b-2 border-cyan-400/30">
              <th className="p-3 text-left font-semibold">Product</th>
              <th className="p-3 font-semibold whitespace-nowrap">
                <div>Meditation</div>
                <div className="text-xs text-slate-400 font-normal">Core</div>
              </th>
              <th className="p-3 font-semibold whitespace-nowrap">
                <div>Reflection</div>
                <div className="text-xs text-slate-400 font-normal">Emotional</div>
              </th>
              <th className="p-3 font-semibold whitespace-nowrap">
                <div>Cultural Depth</div>
                <div className="text-xs text-slate-400 font-normal">Resonance</div>
              </th>
              <th className="p-3 font-semibold whitespace-nowrap">
                <div>AI Personalization</div>
                <div className="text-xs text-slate-400 font-normal">Advanced</div>
              </th>
            </tr>
          </thead>
          <tbody>
            {competitorMatrix.map((c, idx) => (
              <tr 
                key={c.name} 
                className={`border-b border-slate-700 transition ${
                  c.name === 'The Relationships Lab' 
                    ? 'bg-cyan-950/40 hover:bg-cyan-950/60 font-semibold' 
                    : 'hover:bg-slate-800/30'
                }`}
              >
                <td className="p-3 text-left">{c.name}</td>
                <td className={c.meditation === '✔' ? 'text-emerald-400 text-xl' : 'text-red-400/60'}>{c.meditation}</td>
                <td className={c.reflection === '✔' ? 'text-emerald-400 text-xl' : c.reflection === '△' ? 'text-yellow-500 text-xl' : 'text-red-400/60'}>{c.reflection}</td>
                <td className={c.cultural === '✔' ? 'text-emerald-400 text-xl' : 'text-red-400/60'}>{c.cultural}</td>
                <td className={c.ai === '✔' ? 'text-emerald-400 text-xl' : 'text-red-400/60'}>{c.ai}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs text-slate-400">
          ✔ = Full Implementation | △ = Partial | ✖ = Not Available
        </p>
      </div>
    ),
  },

  {
    title: 'Our Unique Advantage',
    content: (
      <div className="max-w-3xl space-y-5">
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 rounded-lg bg-cyan-950/20 border border-cyan-400/20 hover:border-cyan-400/40 transition">
            <span className="text-2xl text-emerald-400 font-bold flex-shrink-0">✓</span>
            <div>
              <h4 className="font-semibold text-cyan-300">Structured Emotional Journeys</h4>
              <p className="text-sm text-slate-300 mt-1">Not random tools—curated paths for specific emotional challenges</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-lg bg-cyan-950/20 border border-cyan-400/20 hover:border-cyan-400/40 transition">
            <span className="text-2xl text-emerald-400 font-bold flex-shrink-0">✓</span>
            <div>
              <h4 className="font-semibold text-cyan-300">Indian Wisdom + Western Psychology</h4>
              <p className="text-sm text-slate-300 mt-1">Blending ancient practices with modern therapeutic approaches</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-lg bg-cyan-950/20 border border-cyan-400/20 hover:border-cyan-400/40 transition">
            <span className="text-2xl text-emerald-400 font-bold flex-shrink-0">✓</span>
            <div>
              <h4 className="font-semibold text-cyan-300">AI-Powered Reflection & Guidance</h4>
              <p className="text-sm text-slate-300 mt-1">Real-time personalization based on user emotional patterns</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-lg bg-cyan-950/20 border border-cyan-400/20 hover:border-cyan-400/40 transition">
            <span className="text-2xl text-emerald-400 font-bold flex-shrink-0">✓</span>
            <div>
              <h4 className="font-semibold text-cyan-300">Affordable & Stigma-Free Access</h4>
              <p className="text-sm text-slate-300 mt-1">Democratizing mental wellness for the Indian market</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    title: 'Revenue Model',
    content: (
      <div className="w-full space-y-6">
        <div className="w-full h-[50vh] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis 
                dataKey="name" 
                angle={-25}
                textAnchor="end"
                height={100}
                stroke="rgb(148, 163, 184)"
              />
              <YAxis 
                label={{ value: 'Revenue Share (%)', angle: -90, position: 'insideLeft', fill: 'rgb(148, 163, 184)' }}
                stroke="rgb(148, 163, 184)"
              />
              <Tooltip content={<RevenueTooltip />} />
              <Bar dataKey="value" fill="#0891b2" radius={[8, 8, 0, 0]}>
                {revenueData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
          {revenueData.map((item, idx) => (
            <div key={idx} className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 text-center">
              <p className="text-xs text-slate-400 mb-1">{item.name}</p>
              <p className="text-lg font-bold" style={{ color: COLORS[idx] }}>{item.value}%</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  {
    title: 'Use of Funds',
    content: (
      <div className="max-w-3xl space-y-4">
        <p className="text-2xl font-light mb-6">Raising <span className="text-emerald-400 font-bold">₹1 Crore</span> for:</p>
        <div className="space-y-3">
          <div className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition">
            <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center flex-shrink-0">
              <span className="text-cyan-400 font-bold text-sm">1</span>
            </div>
            <div>
              <p className="font-semibold">Build AI Personalization Engine</p>
              <p className="text-sm text-slate-400">Core tech for emotional pattern recognition & guidance</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition">
            <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center flex-shrink-0">
              <span className="text-cyan-400 font-bold text-sm">2</span>
            </div>
            <div>
              <p className="font-semibold">Hire Psychologist & Product Team</p>
              <p className="text-sm text-slate-400">Expert content creation & platform development</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition">
            <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center flex-shrink-0">
              <span className="text-cyan-400 font-bold text-sm">3</span>
            </div>
            <div>
              <p className="font-semibold">Expand Content & Research Lab</p>
              <p className="text-sm text-slate-400">Build comprehensive content library & validation studies</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition">
            <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center flex-shrink-0">
              <span className="text-cyan-400 font-bold text-sm">4</span>
            </div>
            <div>
              <p className="font-semibold">Run Initial Growth Experiments</p>
              <p className="text-sm text-slate-400">User acquisition & product-market fit validation</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  {
    title: 'Vision',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
        <p className="text-3xl font-light leading-relaxed max-w-2xl opacity-95">
          To become the world's most trusted emotional wellness lab
        </p>
        <div className="h-1 w-12 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"></div>
        <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
          Blending ancient wisdom, modern psychology, and AI
          to help humans relate better with themselves and others.
        </p>
      </div>
    ),
  },

  {
    title: 'Thank You',
    content: (
      <div className="flex flex-col items-center justify-center h-full space-y-8 text-center">
        <p className="text-4xl font-light">Let's build something meaningful</p>
        <p className="text-xl text-slate-300">The Relationships Lab</p>
        <div className="flex gap-2 text-slate-400">
          <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
          <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
          <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
        </div>
      </div>
    ),
  },
];

/* ---------- COMPONENT ---------- */

export default function PitchSlides() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full flex flex-col items-center justify-center p-12 relative"
        >
          <div className="max-w-6xl w-full flex flex-col items-center h-full">
            <h1 className="text-5xl font-bold mb-12 bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              {slides[index].title}
            </h1>
            <div className="flex-1 flex items-center justify-center w-full">
              {slides[index].content}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <button
        onClick={prev}
        className="absolute left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/50 border border-slate-700 hover:bg-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft size={32} className="text-cyan-400" />
      </button>

      <button
        onClick={next}
        className="absolute right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/50 border border-slate-700 hover:bg-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110 z-10"
        aria-label="Next slide"
      >
        <ChevronRight size={32} className="text-cyan-400" />
      </button>

      {/* Slide Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === index 
                ? 'bg-cyan-400 w-8' 
                : 'bg-slate-600 hover:bg-slate-500'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )};