"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const crisisKeywords = [
  "suicide",
  "kill myself",
  "end my life",
  "self-harm",
  "hopeless",
  "can't go on",
  "overwhelmed to death",
  "murder",
  "giving up",
  "give up",
  "fuck",
  "Suicidal",
];

function isCrisisMessage(text: string) {
  return crisisKeywords.some((kw) =>
    text.toLowerCase().includes(kw.toLowerCase())
  );
}


export default function CognitiveFirstAid() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "I’m here with you. We can slow this moment down together.\n\nWhat best describes what you're dealing with right now?",
    },
  ]);

  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [useIndianWisdom, setUseIndianWisdom] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  // auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isThinking]);

  async function sendMessage(text: string) {
  if (!text.trim()) return;

  // ✅ Crisis detection
  if (isCrisisMessage(text)) {
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
      {
        role: "assistant",
        content:
      "It sounds like you’re in a very difficult place right now.\n" +
      "Please reach out to a trained professional immediately:\n" +
      "In India, Call TeleManas: 14416 \n"+
      "💬 Or WhatsApp Us: +91 95409 64715",
      },
    ]);
    setInput("");
    setIsThinking(false);
    return; // don't call AI
  }

  const userMessage: Message = { role: "user", content: text };

  // optimistic UI update
  setMessages((prev) => [...prev, userMessage]);
  setInput("");
  setIsThinking(true);

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [...messages, userMessage],
        useIndianWisdom,
      }),
    });

    if (!res.ok) {
      // ✅ AI overload / token expired
      throw new Error("AI service unavailable");
    }

    const data = await res.json();

    const aiReply =
      data?.choices?.[0]?.message?.content ??
      "I’m here. Can you tell me a little more?";

    // slight human pause
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: aiReply },
      ]);
      setIsThinking(false);
    }, 600);
  } catch (err) {
    // fallback for AI errors or token limits
    setIsThinking(false);
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content:
          "The AI service is currently unavailable or overloaded. Please reach out directly for support: 💬 [Talk to a counsellor on WhatsApp](https://wa.me/919540964715?text=Hi,%20I%20came%20from%20Cognitive%20First%20Aid).",
      },
    ]);
  }
}


  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-rose-50 flex justify-center px-4 py-10">
      <div className="w-full max-w-3xl">

        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-serif text-gray-800">
            Cognitive First Aid
          </h1>
          <p className="text-md text-rose-500 mt-1">
            Gentle support for moments of emotional overload
          </p>
        </div>

        {/* Chat Card */}
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-gray-100 p-6">

          {/* Symbolic Image */}
          <div className="flex justify-center mb-4">
            <img
              src="/India.png"
              alt="calm"
              className="w-14 opacity-80"
            />
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="h-[360px] overflow-y-auto pr-2"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`w-full flex mb-4 ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-rose-600 text-white rounded-br-sm"
                      : "bg-gray-100 text-gray-800 rounded-bl-sm"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="text-xs text-gray-400 italic ml-2">
                Reflecting…
              </div>
            )}
          </div>

          {/* First Aid Option Tabs */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              {
                label: "I feel overwhelmed 😵‍💫",
                prompt:
                  "I’m feeling mentally overwhelmed and need help slowing things down.",
              },
              {
                label: "Relationship confusion 💔",
                prompt:
                  "I’m feeling confused about a relationship and need clarity, not judgement.",
              },
              {
                label: "Time pressure ⏳",
                prompt:
                  "I feel rushed and under time pressure, and it’s affecting my thinking.",
              },
              {
                label: "Just need clarity 🤍",
                prompt:
                  "I don’t know exactly what I feel, but I need clarity and grounding.",
              },
            ].map(({ label, prompt }) => (
              <button
                key={label}
                onClick={() => sendMessage(prompt)}
                className="px-3 py-1.5 text-sm rounded-full bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="mt-4">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Or you can write freely here…"
              rows={2}
              className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
            <button
              onClick={() => sendMessage(input)}
              className="mt-3 w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white py-2 rounded-xl font-medium hover:opacity-90"
            >
              Continue
            </button>
          </div>

          {/* Indian Wisdom Toggle */}
          <div className="mt-4 flex items-start gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              className="mt-1"
              checked={useIndianWisdom}
              onChange={() => setUseIndianWisdom(!useIndianWisdom)}
            />
            <span>
              Include Indian wisdom when helpful
              <span className="block text-xs text-gray-400">
                Gentle metaphors, never preachy
              </span>
            </span>
          </div>

          {/* Human Support */}
          <div className="mt-6 border-t border-gray-200 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
            <p className="text-gray-600">
              If this feels like more than a pause can hold
              <span className="text-rose-400"> — human support can help.</span>
            </p>

            <a
              href="https://wa.me/919540964715?text=Hi,%20I%20came%20from%20Cognitive%20First%20Aid."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-emerald-700 hover:bg-emerald-100 transition"
            >
              💬 Talk to a counsellor on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}



 