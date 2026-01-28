'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircleIcon } from '@heroicons/react/24/outline'; // Fixed import
import { toPng } from 'html-to-image';
import { useRef } from 'react';
import html2canvas from 'html2canvas';


/* ---------------- TYPES & DATA ---------------- */
// Keep all your existing TYPES, TRIGGERS, GITA_INSIGHTS, RELATIONSHIPS, INNER_RESPONSES

/* ---------------- TYPES ---------------- */
type Phase =
  | 'idle'
  | 'triggerSelected'
  | 'revealing'
  | 'gratitude';

type TriggerKey =
  | 'invalidation'
  | 'domination'
  | 'silence'
  | 'overadvising'
  | 'gaslighting'
  | 'mockery'
  | 'entitlement'
  | 'micromanaging'
  | 'withholding'
  | 'inconsistency';

type InnerResponseKey =
  | 'feelSmall'
  | 'feelAngry'
  | 'shutDown'
  | 'overExplain'
  | 'feelGuilty'
  | 'feelAnxious'
  | 'freeze';

type RelationshipKey =
  | 'partner'
  | 'parent'
  | 'sibling'
  | 'boss'
  | 'friend'
  | 'inlaw';

/* ---------------- DATA ---------------- */
const TRIGGERS = {
  invalidation: {
    label: "They dismiss my feelings",
    genz: "Feeling low-key invisible",
    why: "Your emotional experience is not being acknowledged.",
    body: "Heart rate rises, chest tightens, Buddhi shuts down",
    cbt: "Repeated invalidation trains the brain to doubt its own signals.",
    gita: "Your truth does not require external permission. (BG 2.62–63)",
    action: "Stop over-explaining. State once. Observe response.",
  },
  domination: {
    label: "They interrupt or dominate conversations",
    genz: "No space for me to exist",
    why: "Your voice is repeatedly overridden.",
    body: "Frustration spikes, jaw tightens, thoughts scramble",
    cbt: "Power imbalance activates threat and shutdown responses.",
    gita: "Speech aligned with ego disrupts harmony. (BG 3.35)",
    action: "Pause. Speak slower. Do not compete for airtime.",
  },
  silence: {
    label: "They go silent or withdraw",
    genz: "Left on read… emotionally",
    why: "Your nervous system is seeking closure.",
    body: "Stomach knots, anticipation rises, mind loops",
    cbt: "Ambiguity fuels rumination and anxiety loops.",
    gita: "Stillness is not abandonment. (BG 6.5)",
    action: "Name the silence internally. Do not pursue clarity externally.",
  },
  overadvising: {
    label: "They constantly give advice",
    genz: "Let me live, please",
    why: "Your autonomy feels eroded.",
    body: "Tension in shoulders, internal resistance, Buddhi distracted",
    cbt: "Unsolicited advice signals lack of trust in competence.",
    gita: "Wisdom is not control over another’s path. (BG 18.66)",
    action: "Respond with: ‘I’m not looking for solutions right now.’",
  },
  gaslighting: {
    label: "They deny or rewrite what happened",
    genz: "Am I actually crazy?",
    why: "Your sense of reality feels destabilized.",
    body: "Mind races, chest tightens, Ahamkara reacts",
    cbt: "Contradicted memory triggers identity threat.",
    gita: "Truth remains even when denied. (BG 2.47)",
    action: "Anchor to written facts. Reduce emotional debate.",
  },
  mockery: {
    label: "They joke at my expense",
    genz: "Publicly humbled for laughs",
    why: "Your social standing feels undermined.",
    body: "Blush, heart races, urge to defend",
    cbt: "Humiliation activates shame responses.",
    gita: "Humor without compassion wounds the self. (BG 13.8)",
    action: "Withdraw laughter. Name discomfort privately.",
  },
  entitlement: {
    label: "They act entitled to my time or energy",
    genz: "My boundaries don’t exist",
    why: "Your limits are being ignored.",
    body: "Tension in hands, irritation spikes, Buddhi suppressed",
    cbt: "Boundary violations exhaust regulation capacity.",
    gita: "Desire unchecked becomes grasping. (BG 3.16)",
    action: "Delay responses. Reduce availability.",
  },
  micromanaging: {
    label: "They micromanage or monitor me",
    genz: "I can’t breathe here",
    why: "Your sense of agency is shrinking.",
    body: "Chest tightens, shoulders tense, anxiety rises",
    cbt: "Loss of control triggers helplessness.",
    gita: "Attachment to control creates suffering. (BG 2.50)",
    action: "Clarify ownership. Resist over-justification.",
  },
  withholding: {
    label: "They withhold appreciation or warmth",
    genz: "Affection feels conditional",
    why: "Worth feels tied to performance.",
    body: "Heart tightens, self-questioning, low mood",
    cbt: "Intermittent reinforcement strengthens attachment anxiety.",
    gita: "The Self is not earned. (BG 6.5)",
    action: "Stop seeking praise. Self-validate.",
  },
  inconsistency: {
    label: "They are emotionally inconsistent",
    genz: "Hot today, cold tomorrow",
    why: "Your nervous system can’t predict safety.",
    body: "Mind oscillates, chest tightens, vigilance spikes",
    cbt: "Unpredictability keeps the brain hypervigilant.",
    gita: "Steadiness is a mark of wisdom. (BG 2.70)",
    action: "Track patterns. Reduce emotional investment.",
  },
} as const;

// Add this COMPLETE Gita data object after your TRIGGERS data:

const GITA_INSIGHTS: Record<TriggerKey, { verse: string; quote: string }> = {
  invalidation: { verse: "BG 2.62-63", quote: "From attachment springs desire, from desire anger, from anger confusion..." },
  domination: { verse: "BG 3.35", quote: "Better one's own duty though imperfect than another's done perfectly." },
  silence: { verse: "BG 6.5", quote: "Lift yourself by yourself. Do not let yourself be lowered by others." },
  overadvising: { verse: "BG 18.66", quote: "Abandon all varieties of duties and surrender unto Me alone." },
  gaslighting: { verse: "BG 2.47", quote: "Your right is to action alone, not to the fruits thereof." },
  mockery: { verse: "BG 13.8", quote: "Humility, pridelessness, non-violence, tolerance..." },
  entitlement: { verse: "BG 3.16", quote: "One who does not perform his prescribed duties... falls down." },
  micromanaging: { verse: "BG 2.50", quote: "A man engaged in devotional service... attains peace." },
  withholding: { verse: "BG 6.5", quote: "The self is the friend of the self..." },
  inconsistency: { verse: "BG 2.70", quote: "One who is not disturbed by anything... attains peace." },
} as const;




const RELATIONSHIPS = {
  partner: "Romantic closeness lowers emotional defenses.",
  parent: "Early conditioning bypasses adult regulation.",
  sibling: "Shared history triggers comparison and rivalry.",
  boss: "Power imbalance blocks expression.",
  friend: "Expectation of mutual care heightens hurt.",
  inlaw: "Cultural + familial roles amplify sensitivity.",
} as const;

const INNER_RESPONSES: Record<InnerResponseKey, string> = {
  feelSmall: "I feel small / childish",
  feelAngry: "I feel angry / reactive",
  shutDown: "I shut down",
  overExplain: "I over-explain / justify",
  feelGuilty: "I feel guilty",
  feelAnxious: "I feel anxious",
  freeze: "I freeze",
};

const shareGratitude = async () => {
  if (navigator.share) {
    await navigator.share({
      title: 'A Moment of Gratitude',
      text: 'Even when this relationship triggers me, I choose steadiness.',
      url: window.location.href,
    });
  }
};




export default function TriggerClarityModule() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [relationship, setRelationship] = useState<RelationshipKey>('partner');
  const [relationshipLabel, setRelationshipLabel] = useState<string>('');

  const [trigger, setTrigger] = useState<TriggerKey>('invalidation');
  const [innerResponse, setInnerResponse] = useState<InnerResponseKey>('feelSmall');
  const [name, setName] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [revealStep, setRevealStep] = useState(0);

  const data = TRIGGERS[trigger];
  const gitaInsight = GITA_INSIGHTS[trigger];
  const gratitudeCardRef = useRef<HTMLDivElement>(null);

  const displayRelationship =
  relationshipLabel?.trim()
    ? relationshipLabel
    : relationship.charAt(0).toUpperCase() + relationship.slice(1);


  const pillars = [
    { name: "Manas", status: "HIGH", desc: "Emotional reactivity dominant", color: "rose" },
    { name: "Buddhi", status: "LOW", desc: "Discernment clouded", color: "slate" },
    {
      name: "Ahamkara",
      status: innerResponse?.includes("feelSmall") ? "WOUNDED" : "BALANCED",
      desc: "Self-identity triggered",
      color: "amber",
    },
    { name: "Citta", status: "LOOPING", desc: "Past patterns replaying", color: "indigo" },
  ];

  useEffect(() => {
    if (phase === 'revealing') {
      const timer = setTimeout(() => {
        if (revealStep < 6) setRevealStep((prev) => prev + 1);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [phase, revealStep]);

  const reveal = () => {
    if (!name.trim()) {
      alert('Please enter your name for personalized insights ☕');
      return;
    }
    setPhase('revealing');
    setRevealStep(0);
  };


 const shareOnWhatsApp = () => {
  if (typeof window === "undefined") return;

  const shareUrl = "https://www.therelationshipslab.com/Trigger";

  const text = `💖 A small reflection I wanted to share with you.

I tried this gentle “What is your trigger?” exercise and found it surprisingly insightful.
You might enjoy trying it too 🧡

${shareUrl}

— ${name || "Me"}
The Relationships Lab`;

  window.open(
    `https://wa.me/?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener,noreferrer"
  );
};


{/*
const downloadGratitudeCard = async () => {
  if (!gratitudeCardRef.current) return;

  const dataUrl = await toPng(gratitudeCardRef.current, {
  backgroundColor: '#ffffff',
  pixelRatio: 2,
  cacheBust: true,
  });
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'gratitude-card.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
*/}

const shareGratitudeNative = async () => {
  if (!gratitudeCardRef.current) return;

  // 1. Try native screenshot sharing (iOS/Android)
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Gratitude Card',
        text: `💖 ${gratitude || "I'm grateful you're in my life"} \n\nLove, ${name}`,
        url: window.location.href
      });
      return;
    } catch (err) {
      console.log('Native share failed, using fallback');
    }
  }

  // 2. Copy perfect text for WhatsApp screenshot
  const shareText = `💖 "${gratitude || "I'm really grateful you're in my life 💛"}"

Dear ${displayRelationship || "someone special"},

${gratitude?.trim() || "I just wanted to take a moment to say how much it means to have you in my life."}

With love,
${name || "Me"}

🧡 The Relationships Lab
therelationshipslab.com`;
  
  await navigator.clipboard.writeText(shareText);
  alert('✨ Copied! Take screenshot & share on WhatsApp ❤️');
  
  // 3. Open WhatsApp with text
  window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
};



const downloadGratitudeCard = async () => {
  if (!gratitudeCardRef.current) return;

  try {
    const canvas = await html2canvas(gratitudeCardRef.current, {
      backgroundColor: '#ffffff',
      scale: 3, // Crisp 1080px PNG
      useCORS: true,
      allowTaint: true,
      width: 360,
      height: 640,
      logging: false,
    });

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `gratitude-${name || 'card'}.png`;
    link.click();
  } catch (error) {
    console.error('Download failed:', error);
    alert('Download failed - try screenshot instead ✨');
  }
};


const showGratitudeCard = () => {
    if (!gratitude.trim()) {
      alert('Please share what you appreciate 💖');
      return;
    }
    setPhase('gratitude');
  };

  const shareGratitudeAsImage = async () => {
  if (!gratitudeCardRef.current) return;

  try {
    const dataUrl = await toPng(gratitudeCardRef.current, {
      backgroundColor: '#ffffff',
      pixelRatio: 2,
      cacheBust: true,
    });

    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], 'gratitude-card.png', {
      type: blob.type,
    });

    // Mobile-native share (BEST UX)
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: 'Gratitude Card',
        text: 'A small note of gratitude 🧡',
      });
      return;
    }

    // Desktop fallback: download image
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'gratitude-card.png';
    link.click();

    // Optional WhatsApp nudge
    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        'I made a gratitude card for you 🧡 (image attached)'
      )}`,
      '_blank'
    );
  } catch (err) {
    console.error('Failed to share gratitude card:', err);
  }
};


  const createShareableCard = (type: 'result' | 'gratitude') => {
    const text = type === 'result' 
      ? `${name}'s trigger: ${data.label} → ${data.action}`
      : `💖 To my ${relationship}: "${gratitude}" - ${name}`;
    return `https://wa.me/?text=🧡 The Relationships Lab: ${text} therelationshipslab.com`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-rose-50/40">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-12">

        {/* HEADER */}
        <section className="text-center space-y-6">
          <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-rose-200 px-6 py-3 rounded-full text-sm font-semibold text-emerald-800 shadow-md backdrop-blur-sm">
            <CheckCircleIcon className="w-5 h-5 mr-2" />
            Nervous System → Antahkarna → Gita Clarity
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold text-slate-900"
          >
            Who triggers you?
          </motion.h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Coffee and clarity often go hand in hand. Let us brew a 30-second clarity map for {name || 'you'}!
          </p>
          <p className="text-xs md:text-sm text-rose-600/90 max-w-2xl mx-auto px-4 leading-relaxed">
  This fun trigger test is <strong>not a diagnosis</strong> or therapy substitute. 
  For immediate help, contact us directly or your local crisis hotline.
</p>

        </section>

        {/* INPUTS - Name moved to top */}
        {phase === 'idle' && (
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 lg:p-12 border border-emerald-100/60 shadow-2xl space-y-8 max-w-2xl mx-auto"
          >
            {/* Name Input - Moved to top */}
            <div>
              <label className="text-xl font-serif font-semibold text-slate-800 block mb-3">
                👋 What's your name?
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your first name"
                className="w-full p-5 rounded-3xl border-2 border-slate-200 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100/50 text-xl text-center font-serif shadow-lg transition-all"
              />
            </div>

            {/* Relationship */}
            <div>
              <label className="text-lg font-semibold">This happens with my…</label>
              <select
                value={relationship}
                onChange={(e) => setRelationship(e.target.value as RelationshipKey)}
                className="w-full mt-3 p-4 rounded-xl border-2 border-slate-200 focus:border-rose-400 text-lg"
              >
                {Object.entries(RELATIONSHIPS).map(([key]) => (
                  <option key={key} value={key}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Optional Relationship Label */}
<div>
  <label className="text-sm text-slate-600 font-medium">
    Want to name them more personally? (optional)
  </label>
  <input
    type="text"
    value={relationshipLabel}
    onChange={(e) => setRelationshipLabel(e.target.value)}
    placeholder={
      relationship === 'parent'
        ? 'e.g. Dad or Mom'
        : relationship === 'boss'
        ? 'e.g. Manager'
        : 'e.g. Their name'
    }
    className="
      w-full mt-2 p-3 rounded-xl
      border-2 border-slate-200
      focus:border-emerald-400
      text-base text-center
      font-serif
      transition-all
    "
  />
</div>


            {/* Trigger */}
            <div>
              <label className="text-lg font-semibold">The habit that triggers me most:</label>
              <select
                value={trigger}
                onChange={(e) => setTrigger(e.target.value as TriggerKey)}
                className="w-full mt-3 p-4 rounded-xl border-2 border-slate-200 focus:border-emerald-400 text-lg"
              >
                {Object.entries(TRIGGERS).map(([key, t]) => (
                  <option key={key} value={key}>{t.label}</option>
                ))}
              </select>
            </div>

            {/* Inner Response */}
            <div>
              <label className="text-lg font-semibold">When triggered, I usually…</label>
              <select
                value={innerResponse}
                onChange={(e) => setInnerResponse(e.target.value as InnerResponseKey)}
                className="w-full mt-3 p-4 rounded-xl border-2 border-slate-200 focus:border-rose-400 text-lg"
              >
                {Object.entries(INNER_RESPONSES).map(([key, val]) => (
                  <option key={key} value={key}>{val}</option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={reveal}
              className="w-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-rose-500 text-white font-serif font-bold py-6 px-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all text-xl"
            >
              ☕ Brew {name ? `${name}'s` : 'Personal'} Clarity Report
            </motion.button>
          </motion.section>
        )}

        


        {/* VISUAL REVEAL CARD */}
        <AnimatePresence>
          {phase === 'revealing' && (
            <motion.section
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-gradient-to-br from-emerald-50/90 via-white/90 to-rose-50/90 backdrop-blur-xl rounded-3xl p-8 lg:p-12 border-4 border-emerald-200/60 shadow-2xl max-w-5xl mx-auto"
            >
              {/* BRANDED HEADER */}
              <div className="flex items-center justify-center mb-12 p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-emerald-100/50">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-rose-500 rounded-2xl flex items-center justify-center mr-6 shadow-2xl text-2xl">
                  🧡
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-serif font-bold text-slate-900">Brewing Clarity Report</h2>
                  <p className="text-xl text-emerald-700 font-semibold mt-1">For {name}</p>
                </div>
              </div>

             
              {/* ANIMATED FLOWCHART */}
             <motion.div 
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  className="mb-8 sm:mb-12"
>
  <div className="p-4 sm:p-6 lg:p-8 xl:p-12 bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl border border-emerald-100/50 max-w-[95vw] mx-auto">
    
    {/* Nervous System Flow - Mobile Stacked */}
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      <AnimatePresence>
        {revealStep >= 1 && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col sm:flex-row sm:items-start sm:space-x-3 lg:space-x-4 p-4 sm:p-5 lg:p-6 bg-gradient-to-r from-slate-50 to-emerald-50 rounded-xl sm:rounded-2xl border-l-4 border-slate-400"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-slate-500 to-slate-600 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 shadow-lg mb-2 sm:mb-0 mx-auto sm:mx-0">
              👤
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-semibold text-slate-900 text-base sm:text-lg lg:text-xl break-words px-1">Trigger Event</h4>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed break-words px-1 sm:px-0 mt-1">{data.label}</p>
            </div>
          </motion.div>
        )}

        {revealStep >= 2 && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col sm:flex-row sm:items-start sm:space-x-3 lg:space-x-4 p-4 sm:p-5 lg:p-6 bg-gradient-to-r from-rose-50 to-red-50 rounded-xl sm:rounded-2xl border-l-4 border-rose-400"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-rose-500 to-red-500 rounded-full flex items-center justify-center shrink-0 shadow-lg mb-2 sm:mb-0 mx-auto sm:mx-0">
              💓
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-semibold text-rose-800 text-base sm:text-lg lg:text-xl break-words px-1">Body Response</h4>
              <p className="text-rose-700 text-sm sm:text-base leading-relaxed break-words px-1 sm:px-0 mt-1">{data.body}</p>
            </div>
          </motion.div>
        )}

        {revealStep >= 3 && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col sm:flex-row sm:items-start sm:space-x-3 lg:space-x-4 p-4 sm:p-5 lg:p-6 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl sm:rounded-2xl border-l-4 border-emerald-400"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shrink-0 shadow-lg mb-2 sm:mb-0 mx-auto sm:mx-0">
              🧠
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-semibold text-emerald-800 text-base sm:text-lg lg:text-xl break-words px-1">Brain Pattern</h4>
              <p className="text-emerald-700 text-sm sm:text-base leading-relaxed break-words px-1 sm:px-0 mb-2 mt-1">
                {data.cbt}
              </p>
              <p className="text-xs sm:text-sm lg:text-sm text-emerald-600 italic leading-relaxed px-1">
                Your mind learned this as protection — not as truth.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </div>

               
<motion.section
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  className="
    w-full
    max-w-6xl
    mx-auto
    p-6 sm:p-8 lg:p-12
    bg-gradient-to-br from-emerald-50/90 to-rose-50/90
    rounded-3xl
    shadow-2xl
    border-4 border-white/50
  "
>
  {/* Section Header */}
  <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
     <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900">
    Your Inner Antahkarna Landscape
  </h2>

  <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
  These four aspects of the Antahkarana shape how your inner world responds to{" "}
  <span className="inline-block mx-1 px-2 py-0.5 rounded-lg bg-rose-100 text-rose-800 font-semibold italic">
    “{INNER_RESPONSES[innerResponse]}”
  </span>{" "}
  under emotional pressure.
</p>

<p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
  This often shows up in relationships as{" "}
  <span className="inline-block mx-1 px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 font-medium italic">
    “{RELATIONSHIPS[relationship]}”
  </span>
</p>

    {/* Soft divider */}
    <div className="mt-6 w-20 h-1 bg-emerald-300/60 rounded-full mx-auto" />
  </div>

  {/* Pillars Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-1 gap-6 lg:gap-8">
    {pillars.map((pillar, i) => (
      <motion.div
        key={pillar.name}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: i * 0.12 }}
        whileHover={{ scale: 1.02 }}
        className={`
          relative
          flex
          flex-col
          justify-between
          rounded-3xl
          border
          shadow-lg
          p-6 sm:p-8
          min-h-[240px]
          transition-all
          ${
            pillar.color === "rose"
              ? "bg-rose-100/70 border-rose-200"
              : pillar.color === "slate"
              ? "bg-slate-100/70 border-slate-200"
              : pillar.color === "amber"
              ? "bg-amber-100/70 border-amber-200"
              : "bg-indigo-100/70 border-indigo-200"
          }
        `}
      >
        {/* Name */}
        <div className="text-lg sm:text-xl font-bold text-slate-900">
          {pillar.name}
        </div>

        {/* Status */}
        <div className="my-4">
          <div className="text-xl sm:text-2xl font-black text-slate-800 leading-tight">
            {pillar.status}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base leading-relaxed text-slate-700">
          {pillar.desc}
        </p>
      </motion.div>
    ))}
  </div>
</motion.section>


                {revealStep >= 4 && (
  <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6 }}
    className="mt-16 flex justify-center"
  >
    <div className="w-full max-w-4xl 
                    bg-gradient-to-br from-amber-50 to-emerald-50
                    border-2 border-emerald-200/60
                    rounded-3xl p-10 text-center shadow-2xl">

      {/* TITLE */}
      <h3 className="text-2xl font-serif font-bold text-emerald-800 mb-4">
        Regulating Antahkarana- Let Buddhi Reboot
      </h3>

      {/* PAUSE */}
      <p className="text-slate-700 text-lg mb-5">
        ⚡ Once trigger is detected — <strong>Pause-- do nothing for 30 seconds</strong> 
      </p>

      {/* MICRO ANIMATION */}
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-emerald-600 font-semibold text-lg mb-2"
      >
        Feel Buddhi re-entering…
      </motion.div>

      <p className="text-md text-rose-500 mb-6">
        Take 3 slow breaths • Longer exhale • Do not respond to trigger yet
      </p>

      {/* FLOW */}
      
      <div className="bg-white/90 rounded-2xl p-6 mb-6 
                      font-semibold text-emerald-700 text-base">
           <h3 className="text-rose-700 underline underline-offset-4">How the flow works</h3>             
        Trigger → Body reacts → Old memory activates →{" "}
        <span className="text-rose-600 font-bold">⏸ PAUSE HERE</span> 
      </div>

      <div className="bg-white/90 rounded-2xl p-6 mb-6 
                      font-semibold text-emerald-800 text-base">
       
        <span className="text-rose-600 font-bold">Take control and choose how you respond</span> 
      </div>

      {/* MEANING */}
      <p className="text-slate-700 text-base leading-relaxed max-w-2xl mx-auto">
        You cannot stop the first body reaction.
        <br />
        <strong>Your agency and ability to take control lives in the pause.</strong>
        <br />
        This latency allows Buddhi to return.
      </p>
    </div>
  </motion.div>
)}

              </motion.div>

              {/* GITA PRESCRIPTION */}
             <motion.div /* anim */ className="bg-gradient-to-r from-rose-50/90 to-rose-100/50 backdrop-blur-xl p-6 sm:p-8 md:p-10 lg:p-12 rounded-3xl border-l-8 border-rose-400 shadow-2xl text-center mx-2 sm:mx-0">
  {/* icon */}
  <h3 /* ... */>Gita Prescription</h3>
  <div className="bg-white/90 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-xl mb-6 mx-1">
    <div className="text-xl sm:text-2xl font-bold text-rose-700 mb-4 break-words px-1">{gitaInsight.verse}</div>
    <p className="text-rose-800 italic font-serif text-lg sm:text-xl leading-relaxed mb-6 break-words px-2">{gitaInsight.quote}</p>
  </div>
  {/* explanation */}
  <p className="text-rose-700 font-semibold text-base sm:text-lg break-words px-2">{data.action}</p>
</motion.div>

{/* Soft divider */}
    <div className="mt-6 w-20 h-1 bg-emerald-300/60 rounded-full mx-auto" />

              {/* GRATITUDE CARD - Integrated in Reveal */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: revealStep >= 6 ? 1 : 0 }}
                className="bg-gradient-to-br from-emerald-50/80 via-white/90 to-rose-50/50 backdrop-blur-xl p-10 lg:p-12 rounded-3xl border-4 border-emerald-200/60 shadow-xl"
              >
                <h2 className="text-xl font-serif font-bold text-emerald-700 text-center mb-8">
                  Gratitude is a powerful tool to manage triggers and restore <strong>your</strong>inner agency...Shall we try?
                </h2>

                <h4 className="text-xl font-serif font-semibold text-rose-700 text-center mb-8">
                  💌 If you like, craft a gratitude card for {displayRelationship} and share with them if comfortable for you, 
                  else keep with yourself as a reminder.
                </h4>
                
                {/* Live Preview Card */}
                {/* 1. LIVE PREVIEW (Replace preview div): */}
<div className="max-w-[95vw] sm:max-w-sm md:max-w-md mx-auto mb-12 p-0 pointer-events-none">
  <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border-8 border-gradient-to-r from-emerald-100/80 via-white/50 to-rose-100/80 w-full max-w-[360px] sm:max-w-[420px] mx-auto">
    {/* Header - Compact Mobile */}
    <div className="bg-gradient-to-r from-emerald-500 via-emerald-600 to-rose-500 p-4 sm:p-6 md:p-8 text-center">
      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-white/30 backdrop-blur-sm rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-2xl mb-3 sm:mb-4 mx-1">
        🧡
      </div>
      <h5 className="text-xl sm:text-2xl md:text-[1.75rem] font-serif font-bold text-white leading-tight break-words px-2 sm:px-0 tracking-tight[-0.02em]">
        The Relationships Lab
      </h5>
    </div>
    {/* Main Content */}
    <div className="p-6 sm:p-8 md:p-10 text-center space-y-4 sm:space-y-6">
      <div className="text-5xl sm:text-6xl mx-auto w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-emerald-50 to-rose-50 rounded-full flex items-center justify-center shadow-xl border-4 border-white mx-2">
        💖
      </div>
      <p className="text-lg sm:text-xl md:text-2xl font-serif font-semibold text-slate-900 italic leading-[1.3] tracking-tight break-words overflow-wrap-anywhere hyphens-auto px-3 sm:px-6 min-h-[90px] sm:min-h-[100px] flex items-center justify-center max-w-[260px] sm:max-w-none mx-auto line-clamp-3 sm:line-clamp-none">
        "{gratitude || "I am grateful you're in my life 💛"}"
      </p>
      <div className="flex flex-col items-center space-y-2 sm:space-y-4 pt-4 sm:pt-6 border-t-2 border-emerald-100/50">
        <div className="text-base sm:text-lg font-semibold text-emerald-800 break-words px-1">To my {displayRelationship}</div>
        <div className="text-base sm:text-lg font-semibold text-rose-700 leading-tight break-words px-1 text-center">
          Love,{/* Mobile line break */} <br className="sm:hidden" /> {name}
        </div>
      </div>
    </div>
  </div>
</div>
                {/* Input */}
                <div className="max-w-2xl mx-auto space-y-4">
                  <input
                    type="text"
                    value={gratitude}
                    onChange={(e) => setGratitude(e.target.value)}
                    placeholder='e.g. "I appreciate how you always listen without judgment"'
                    maxLength={140}
                    className="w-full p-6 rounded-3xl border-2 border-slate-200 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100/50 text-lg text-center font-serif shadow-xl transition-all"
                  />
                  <p className="text-xs text-slate-500 text-center">{gratitude.length}/140</p>
                </div>
                {/*
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={showGratitudeCard}
                  className="w-full max-w-md mx-auto block mt-8 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-serif font-bold py-5 px-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all text-lg"
                >
                  ✨ Generate My Gratitude Card
                </motion.button>
                */}
                   <motion.button
    onClick={() => {
      // Perfect screenshot instructions
      alert('📸 Perfect! Take screenshot now:\n\n1️⃣ iPhone: Power + Volume Up\n2️⃣ Android: Power + Volume Down\n3️⃣ Share directly to WhatsApp ❤️');
    }}
    className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold py-4 px-6 rounded-2xl shadow-xl hover:shadow-2xl text-lg"
  >
    🖼️ Screenshot & Send
  </motion.button>     

 <div className="mt-12 text-center max-w-xl mx-auto">
  <p className="text-slate-500 mb-2 text-sm tracking-wide uppercase">
    A small signal worth noticing
  </p>

  <p className="text-slate-700 text-lg mb-4">
    Did expressing gratitude feel{" "}
    <span className="font-semibold text-rose-700">uneasy</span>?
  </p>

  <p className="text-slate-600 mb-6 leading-relaxed">
    That discomfort is often where the most honest insights begin.
  </p>

  <Link
    href="/explain-me"
    className="inline-flex items-center gap-2
               text-rose-700 font-serif font-semibold
               underline underline-offset-8
               hover:text-emerald-700 transition-colors"
  >
    → Explore your clarity report for a more detailed analysis of your difficult life situation.
  </Link>
</div>
</motion.div>
                 

                
              {/* SHARE BUTTON 
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: revealStep >= 6 ? 1 : 0 }}
                whileHover={{ scale: 1.02 }}
                className="w-full max-w-md mx-auto block mt-12 bg-gradient-to-r from-slate-500 to-slate-600 text-white font-serif font-bold py-4 px-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all"
                onClick={() => {
                  const shareText = `🧡 The Relationships Lab\n${name}'s Clarity:\n"${data.label}" → ${data.action}\nGita ${gitaInsight.verse}\ntherelationshipslab.com`;
                  window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
                }}
              >
                📱 Share My Full Clarity Report
              </motion.button>
              */}
            </motion.section>
          )}
        </AnimatePresence>

        {/* FINAL GRATITUDE DISPLAY */}
        <AnimatePresence>
          {phase === 'gratitude' && (
            <motion.section
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto bg-white/95 backdrop-blur-xl rounded-3xl p-16 border-8 border-gradient-to-r from-emerald-200/70 to-rose-200/70 shadow-3xl text-center"
            >
              <div className="flex items-center justify-center mb-12 p-8 bg-gradient-to-r from-emerald-50 to-rose-50 rounded-3xl shadow-2xl">
                <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-rose-500 rounded-3xl flex items-center justify-center mr-6 shadow-2xl text-3xl">
                  🧡
                </div>
                <div>
                  <h2 className="text-4xl font-serif font-bold text-slate-900">Gratitude Card</h2>
                  <p className="text-2xl text-emerald-700 font-semibold">From {name}</p>
                </div>
              </div>

              {/* Replace your GRATITUDE CONTENT div in the final gratitude display with this: */}

             {/* iPhone 12 Mini PERFECT Gratitude Card - Replace gratitudeCardRef */}

<div ref={gratitudeCardRef} className="max-w-[320px] w-full mx-auto bg-white shadow-2xl rounded-3xl border-8 border-emerald-100 p-6 sm:p-8">
  {/* Header */}
  <div className="text-center mb-6 p-6 bg-gradient-to-r from-emerald-500 to-rose-500 text-white rounded-2xl -mx-6 sm:-mx-8 mb-8 shadow-2xl">
    <div className="w-16 h-16 mx-auto bg-white/40 rounded-2xl flex items-center justify-center shadow-xl mb-3 sm:mb-4">🧡</div>
    <h3 className="text-lg font-bold font-serif leading-tight">The Relationships Lab</h3>
    <p className="text-sm opacity-90 mt-1 font-medium">A small note of gratitude</p>
  </div>

  {/* Heart */}
  <div className="text-center mb-6">
    <div className="w-20 h-20 mx-auto bg-gradient-to-r from-emerald-50 to-rose-50 rounded-full flex items-center justify-center shadow-lg border-4 border-white text-4xl sm:text-5xl">
      💖
    </div>
  </div>

  {/* Message - Bulletproof Overflow */}
  <div className="text-center mb-8 px-2 sm:px-4">
    <p className="text-lg sm:text-xl font-serif font-semibold italic text-slate-900 leading-[1.25] tracking-tight 
                  break-words overflow-wrap-anywhere hyphens-auto 
                  max-w-[280px] mx-auto
                  min-h-[100px] flex items-center justify-center
                  line-clamp-4 sm:line-clamp-none">
      "{gratitude || "I'm really grateful you're in my life 💛"}"
    </p>
  </div>

  {/* Signature Box */}
  <div className="bg-gradient-to-r from-emerald-50 to-rose-50 p-6 sm:p-8 rounded-2xl border-l-8 border-emerald-200 shadow-inner mb-6 -mx-6 sm:-mx-8">
    <p className="text-base sm:text-lg font-medium mb-3 leading-tight">
      Dear <span className="font-bold text-emerald-800">{displayRelationship || "someone special"}</span>,
    </p>
    <div className="text-sm sm:text-base leading-relaxed text-rose-800 mb-6 max-h-20 overflow-hidden line-clamp-4 px-1">
      {gratitude?.trim() || "I just wanted to take a moment to say how much it means to have you in my life. Your presence, care, and support don't go unnoticed."}
    </div>
    <div className="text-right mt-4">
      <div className="text-sm mb-1">With love,</div>
      <div className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">{name || "Me"}</div>
    </div>
  </div>

  {/* Footer */}
  <div className="flex items-center justify-center gap-2 pt-4 border-t-2 border-slate-100 text-xs sm:text-sm">
    <span className="text-slate-600 font-medium">Brought to you by</span>
    <a href="https://www.therelationshipslab.com" target="_blank" rel="noopener noreferrer" 
       className="font-bold text-emerald-700 hover:text-emerald-800 text-xs sm:text-sm flex items-center gap-1">
      The Relationships Lab 🧡
    </a>
  </div>
</div>



 <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 mt-8">
  {/*
  <motion.button
    onClick={shareGratitudeNative}
    className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold py-4 px-6 rounded-2xl shadow-xl hover:shadow-2xl text-lg"
  >
    📱 Share on WhatsApp
  </motion.button>
  */}
  <motion.button
    onClick={() => {
      // Perfect screenshot instructions
      alert('📸 Perfect! Take screenshot now:\n\n1️⃣ iPhone: Power + Volume Up\n2️⃣ Android: Power + Volume Down\n3️⃣ Share directly to WhatsApp ❤️');
    }}
    className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold py-4 px-6 rounded-2xl shadow-xl hover:shadow-2xl text-lg"
  >
    🖼️ Screenshot & Send
  </motion.button>
</div>



             

             

            </motion.section>
          )}
        </AnimatePresence>
      </div>
      {/* Share Invitation */}
{/* Share Invitation */}
<div className="mt-20 pt-12 border-t border-rose-200/70 text-center max-w-2xl mx-auto">
  <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">
  Want someone else to experience this?
</h3>

<p className="text-slate-600 max-w-xl mx-auto mb-6">
  Many people discover their patterns only when someone gently nudges them.
</p>


  <div className="mt-6 flex justify-center">
    <button
  onClick={shareOnWhatsApp}
  className="inline-flex items-center gap-2 px-7 py-4 rounded-full
             bg-[#25D366] hover:bg-[#1EBE57]
             text-white font-semibold shadow-xl
             hover:scale-[1.03] transition-all"
>
  💌 Share this Trigger Exercise
</button>

  </div>
</div>

 <div className="mt-16 text-center">
  <Link
    href="/"
    className="inline-flex items-center gap-3
               px-8 py-4 rounded-3xl
               bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500
               text-white font-serif font-bold
               shadow-2xl hover:scale-[1.03] transition"
  >
    🏠 Return to the Recovery Lab
  </Link>

  <p className="text-xs text-slate-500 mt-3">
    A calm space to explore more gently.
  </p>
</div>


    </div>
    
  );

  
}






