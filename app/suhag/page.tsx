"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

type Language = "hi" | "en";
type Message = { role: "user" | "assistant"; content: string };
type KundliData = {
  dob: string;
  time: string;
  place: string;
  profile: { moonSign: string; dosha: string; suhagType: string };
};

const translations = {
  hi: {
    title: "सुहाग",
    subtitle: "गीता + वेदिक + मनोविज्ञान",
    description: "आपकी शादी के बाद की भावनाओं का सच्चा साथी",
    onboardingTitle: "कुंडली",
    onboardingBtn: "अपनी सुहाग कुंडली बनाएं ✨",
    welcome: "नमस्ते बहू रानी ✨\n\nआपके सुहाग का साथी हूँ मैं। आज का भाव कैसा है?\n\nपहले अपनी कुंडली बता दें तो और सटीक मार्गदर्शन कर सकूं।",
    profileWelcome: "आपकी कुंडली तैयार! ✨\nआज का भाव कैसा है?",
    inputPlaceholder: "अपना मन खोलकर बताइए... मैं गीता, कुंडली और मनोविज्ञान से सुनूंगी ❤️",
    quickActions: [
      { label: "सास का ताना मिला 😔", prompt: "सास ने फिर ताना मारा cooking के बारे में" },
      { label: "परिवार दबाव 👨‍👩‍👧", prompt: "बहुत family pressure feel हो रहा है" },
      { label: "गीता श्लोक चाहिए 📿", prompt: "गीता से कोई श्लोक चाहिए detachment के लिए" },
      { label: "आज का transit 🪐", prompt: "आज मेरी कुंडली कैसी है?" }
    ],
    thinking: "गीता+कुंडली से सोच रही हूँ...",
    gitaQuote: 'गीता कहती हैं: <span className="font-serif text-saffron-600">"कर्मण्येवाधिकारस्ते"</span> - केवल कर्म करो, फल की चिंता मत करो।',
    whatsapp: "💬 अगर और बात करनी हो - काउंसलर से बात करें",
    whatsappText: "सुहाग से आ रही हूँ",
    fallbackReply: "गीता जी कहती हैं - 'कर्मण्येवाधिकारस्ते'। छोटे कदम से शुरुआत करते हैं। क्या हुआ आज?",
    loadWelcome: "नमस्ते {suhagType}! ✨\nआपकी {moonSign} चंद्र राशि और {dosha} दोष के अनुसार...\n\nआज का भाव कैसा है?",
    profileMsg: "आपकी कुंडली तैयार! ✨\n\n{moonSign} चंद्र राशि, {dosha} दोष\nसुहाग प्रकार: {suhagType}\n\nआज {transit}। अब बताइए, मन में क्या चल रहा है?"
  },
  en: {
    title: "Suhag",
    subtitle: "Gita + Vedic + Psychology",
    description: "Your true companion for post-marriage emotions",
    onboardingTitle: "Kundli",
    onboardingBtn: "Create Your Suhag Kundli ✨",
    welcome: "Namaste Bahu Rani ✨\n\nI'm your Suhag companion. How's your heart today?\n\nShare your birth details first for precise guidance.",
    profileWelcome: "Your Kundli is ready! ✨\n\nHow are you feeling today?",
    inputPlaceholder: "Share openly... I'll listen with Gita, Kundli & psychology ❤️",
    quickActions: [
      { label: "Got saas taana 😔", prompt: "Saas gave taana about my cooking again" },
      { label: "Family pressure 👨‍👩‍👧", prompt: "Feeling too much family pressure" },
      { label: "Need Gita shloka 📿", prompt: "Need Gita shloka for detachment" },
      { label: "Today's transit 🪐", prompt: "What's my kundli transit today?" }
    ],
    thinking: "Reflecting with Gita+Kundli...",
    gitaQuote: 'Gita says: <span className="font-serif text-saffron-600">"Karmanyevadhikaraste"</span> - Focus on action, not results.',
    whatsapp: "💬 Need more support? Talk to counsellor",
    whatsappText: "Coming from Suhag",
    fallbackReply: "Gita says - 'Karmanyevadhikaraste'. Let's start with small steps. What happened today?",
    loadWelcome: "Namaste {suhagType}! ✨\nYour {moonSign} Moon sign and {dosha} dosha...\n\nHow are you feeling today?",
    profileMsg: "Your Kundli is ready! ✨\n\n{moonSign} Moon sign, {dosha} dosha\nSuhag type: {suhagType}\n\nToday: {transit}. Now tell me, what's on your mind?",
  }
} as const;

const saasBahuKeywords = [
  "saas", "बहू", "माँ", "मिल", "taana", "ताना", "control", "कंट्रोल",
  "expect", "मानना", "cooking", "खाना", "family", "परिवार", "in-law"
];

function detectSassBahu(text: string) {
  return saasBahuKeywords.some((kw) =>
    text.toLowerCase().includes(kw.toLowerCase())
  );
}

function getMoonSign(dob: string, lang: Language): string {
  const signs = lang === "hi" 
    ? ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"]
    : ["Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya", "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena"];
  return signs[new Date(dob).getDate() % 12];
}
function getTodayTransit(kundli: KundliData, lang: Language): string {
  const transits = lang === "hi"
    ? ["चंद्रमा 4th घर में - परिवार में शांति का समय", "शनि दृष्टि - धैर्य रखें", "मंगल ऊँच का - आत्मविश्वास बढ़ेगा"]
    : ["Moon in 4th house - family peace", "Saturn drishti - be patient", "Mars exalted - confidence boost"];
  return transits[new Date().getDay() % 3];
}
export default function Suhag() {
  const [lang, setLang] = useState<Language>("hi");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [step, setStep] = useState<"onboarding" | "chat">("onboarding");
  const [kundliData, setKundliData] = useState<KundliData | null>(null);
  
  const t = translations[lang];
  const scrollRef = useRef<HTMLDivElement>(null);

  const toggleLang = () => {
    const newLang: Language = lang === "hi" ? "en" : "hi";
    setLang(newLang);
  };

  // Load initial message on lang/step change
  useEffect(() => {
    if (step === "onboarding") {
      setMessages([{ role: "assistant", content: t.welcome }]);
    }
  }, [lang, step, t.welcome]);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isThinking]);

  // Load user data from Supabase on mount
  useEffect(() => {
    loadUserKundli();
  }, []);

  async function loadUserKundli() {
    if (typeof window !== "undefined") {
      const userId = localStorage.getItem("userId") || `guest_${Date.now()}`;
      localStorage.setItem("userId", userId);
      
      try {
        const response = await fetch("/api/suhag/user", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, action: "load" }),
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.kundli) {
            setKundliData(data.kundli);
            setStep("chat");
            const loadMsg = t.loadWelcome
  .replace("{suhagType}", data.kundli.profile.suhagType)
  .replace("{moonSign}", data.kundli.profile.moonSign)
  .replace("{dosha}", data.kundli.profile.dosha);

            setMessages([{ role: "assistant", content: loadMsg }]);
          }
        }
      } catch (err) {
        console.log("New user");
      }
    }
  }

  async function saveKundli(data: KundliData) {
    const userId = localStorage.getItem("userId")!;
    await fetch("/api/suhag/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, action: "save", kundli: data }),
    });
  }

  async function handleOnboarding() {
    const dob = (document.getElementById("dob") as HTMLInputElement).value;
    const time = (document.getElementById("time") as HTMLInputElement).value || "12:00";
    const place = (document.getElementById("place") as HTMLInputElement).value || "Delhi";

    if (!dob) return;

    const profile = {
  moonSign: getMoonSign(dob, lang),  // ✅ Pass lang
  dosha: Math.random() > 0.5 ? (lang === "hi" ? "मांगलिक" : "Manglik") : (lang === "hi" ? "सामान्य" : "Normal"),
  suhagType: lang === "hi" 
    ? ["सुहाग रानी", "गृहिणी", "सखी"][Math.floor(Math.random() * 3)]
    : ["Suhag Rani", "Grihini", "Sakhi"][Math.floor(Math.random() * 3)]
};


    const kundli: KundliData = { dob, time, place, profile };
    setKundliData(kundli);
    await saveKundli(kundli);
    setStep("chat");

    const transit = getTodayTransit(kundli, lang);  // ✅ Pass lang


    const profileMsg = t.profileMsg
      .replace("{moonSign}", profile.moonSign)
      .replace("{dosha}", profile.dosha)
      .replace("{suhagType}", profile.suhagType)
      .replace("{transit}", transit);
    
    setMessages([{ role: "assistant", content: profileMsg }]);
  }

  async function sendMessage(text: string) {
    if (!text.trim() || step === "onboarding") return;

    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsThinking(true);

    const context = kundliData ? `Kundli: ${JSON.stringify(kundliData.profile)}. Today: ${getTodayTransit(kundliData, lang)}.` : "";

    try {
      // In sendMessage(), change to Suhag-specific endpoint:
const res = await fetch("/api/suhag/chat", {  // ✅ New endpoint
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    messages: [...messages, userMessage],
    context: `Language: ${lang}. Kundli: ${JSON.stringify(kundliData?.profile)}. SassBahu: ${detectSassBahu(text)}`,
    temperature: 0.7
  }),
});

      const data = await res.json();
      const aiReply = data?.choices?.[0]?.message?.content ?? t.fallbackReply;

      setTimeout(() => {
        setMessages((prev) => [...prev, { role: "assistant", content: aiReply }]);
        setIsThinking(false);
      }, 800);
    } catch (err) {
      setIsThinking(false);
      setMessages((prev) => [...prev, { role: "assistant", content: t.fallbackReply }]);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-indigo-50 flex justify-center px-4 py-10">
      <div className="w-full max-w-3xl">
        {/* Language Toggle */}
        <div className="flex justify-end mb-6 p-2">
          <button
            onClick={toggleLang}
            className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all text-sm font-medium flex items-center gap-1"
          >
            {lang === "hi" ? "🇺🇸 English" : "🇮🇳 हिंदी"}
          </button>
        </div>

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-3 bg-white/70 rounded-2xl p-4 shadow-lg">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-rose-400 rounded-2xl flex items-center justify-center">
              <span className="text-2xl">🌸</span>
            </div>
            <div>
              <h1 className="text-3xl font-serif text-gray-800 font-medium">{t.title}</h1>
              <p className="text-lg text-rose-600 mt-1">{t.subtitle}</p>
            </div>
          </div>
          <p className="text-md text-gray-600 mt-4 max-w-md mx-auto">{t.description}</p>
        </div>

        {/* Main Chat Card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
          {step === "onboarding" ? (
            <div className="text-center">
              <div className="mx-auto w-24 h-24 bg-gradient-to-br from-orange-200 to-rose-200 rounded-3xl flex flex-col items-center justify-center mb-6 shadow-lg">
                <span className="text-3xl mb-1">🪔</span>
                <span className="text-sm font-medium text-orange-700">{t.onboardingTitle}</span>
              </div>
              
              <div className="space-y-4 max-w-md mx-auto">
                <input
                  id="dob"
                  type="date"
                  className="w-full rounded-2xl border border-gray-200 p-4 text-lg text-center focus:ring-4 focus:ring-orange-200"
                  max={new Date().toISOString().split('T')[0]}
                />
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <input
                    id="time"
                    type="time"
                    className="rounded-xl border border-gray-200 p-3 text-center"
                  />
                  <input
                    id="place"
                    type="text"
                    placeholder={lang === "hi" ? "Delhi" : "Delhi"}
                    className="rounded-xl border border-gray-200 p-3 text-center"
                  />
                </div>
                <button
                  onClick={handleOnboarding}
                  className="w-full bg-gradient-to-r from-orange-500 to-rose-500 text-white py-4 rounded-2xl font-medium text-lg hover:opacity-90 shadow-lg"
                >
                  {t.onboardingBtn}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div ref={scrollRef} className="h-[400px] overflow-y-auto pr-2 mb-6">
                {messages.map((m, i) => (
                  <div key={i} className={`w-full flex mb-4 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] px-5 py-4 rounded-3xl text-sm leading-relaxed shadow-sm whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-br-none"
                        : "bg-gradient-to-r from-orange-50 to-rose-50 border border-orange-200 text-gray-800 rounded-bl-none"
                    }`}>
                      {m.content}
                    </div>
                  </div>
                ))}
                {isThinking && (
                  <div className="flex items-center gap-2 text-sm text-gray-400 ml-2">
                    <div className="w-5 h-5 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin" />
                    {t.thinking}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {t.quickActions.map(({ label, prompt }) => (
                  <button
                    key={label}
                    onClick={() => sendMessage(prompt)}
                    className="px-4 py-2 text-sm rounded-2xl bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100 transition"
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Input - FIXED with Submit Button */}
<div className="relative mb-6">
  <textarea
    value={input}
    onChange={(e) => setInput(e.target.value)}
    placeholder={t.inputPlaceholder}
    rows={2}
    className="w-full rounded-3xl border border-gray-200 p-4 pr-28 text-sm focus:outline-none focus:ring-4 focus:ring-orange-200 resize-none"
    onKeyPress={(e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input);
      }
    }}
  />
  <button
    onClick={() => sendMessage(input)}
    disabled={isThinking || !input.trim()}
    className="absolute right-2 bottom-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm rounded-xl font-medium hover:opacity-90 disabled:opacity-50 shadow-lg transition-all h-[42px]"
  >
    {isThinking ? "सोच रही..." : "भेजें"}
  </button>
</div>

            </>
          )}

          <div className="mt-8 pt-6 border-t border-orange-100">
            <p 
              className="text-sm text-gray-600 text-center mb-4"
              dangerouslySetInnerHTML={{ __html: t.gitaQuote }}
            />
            <a
              href={`https://wa.me/919540964715?text=${encodeURIComponent(t.whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-6 py-3 text-emerald-700 font-medium hover:bg-emerald-100 transition"
            >
              {t.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
