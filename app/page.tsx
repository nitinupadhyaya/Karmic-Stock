"use client";

import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
//import PuzzleSVG from './PuzzleSVG';

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <main className={`${inter.className} bg-white text-gray-900`}>
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-24 space-y-6 bg-gradient-to-b from-white to-teal-50">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-gray-600"
        >
          Invest in Relationships. <br /> Build Lasting Emotional Wealth.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl text-gray-600 max-w-2xl"
        >
          Track, balance, and grow your Emotional Index just like a portfolio.
          Build stronger bonds with Self, Others, and the Divine.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex gap-4"
        >
          <Link href="/auth">
            <Button className="bg-teal-600 text-white rounded-xl px-6 py-3 hover:bg-teal-700">
              Start Tracking
            </Button>
          </Link>
          <Button
            variant="outline"
            className="rounded-xl px-6 py-3 border-gray-300"
          >
            Learn More
          </Button>
          <Link href="/blog">
          <Button variant="outline" className="rounded-xl px-6 py-3 border-teal-600 text-teal-600 hover:bg-teal-100">
          Read Our Blogs
          </Button>
          </Link>
        </motion.div>

        {/*
        <div>
          <PuzzleSVG />
        </div> */}

        {/* Hero Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <svg
            width="500"
            height="300"
            viewBox="0 0 500 300"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background glow */}
            <circle cx="250" cy="220" r="90" fill="teal" opacity="0.1">
              <animate
                attributeName="r"
                values="85;95;85"
                dur="6s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Meditation person */}
            <circle cx="250" cy="180" r="30" fill="#2563EB" />
            <rect
              x="235"
              y="210"
              width="30"
              height="40"
              rx="15"
              fill="#2563EB"
            />

            {/* Left person (phone) */}
            <circle cx="120" cy="160" r="20" fill="#14B8A6" />
            <rect
              x="105"
              y="180"
              width="30"
              height="50"
              rx="10"
              fill="#14B8A6"
            />
            <rect x="110" y="155" width="8" height="15" fill="black" />

            {/* Right person (reading) */}
            <circle cx="380" cy="160" r="20" fill="#9333EA" />
            <rect
              x="365"
              y="180"
              width="30"
              height="50"
              rx="10"
              fill="#9333EA"
            />
            <rect
              x="372"
              y="150"
              width="16"
              height="12"
              fill="white"
              stroke="black"
            />

            {/* Connecting line */}
            <path
              d="M120 160 C200 80, 300 80, 380 160"
              stroke="#CBD5E1"
              strokeWidth="2"
              fill="none"
            >
              <animate
                attributeName="stroke-dasharray"
                values="0,600;600,0"
                dur="6s"
                repeatCount="indefinite"
              />
            </path>

            {/* Floating particles */}
            <circle cx="200" cy="80" r="4" fill="gold">
              <animate
                attributeName="cy"
                values="80;70;80"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="300" cy="60" r="4" fill="gold">
              <animate
                attributeName="cy"
                values="60;50;60"
                dur="5s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-20 bg-white">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-600"
        >
          How It Works
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Track Relationships",
              desc: "Log your time & emotions for each connection.",
              icon: "📊",
            },
            {
              title: "Grow Emotional Index",
              desc: "See your emotional credits, debits, and balance.",
              icon: "📈",
            },
            {
              title: "Get Daily Nudges",
              desc: "Actionable micro-investments in your well-being.",
              icon: "✨",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition text-center"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Emotional Portfolio Preview */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <Image
            src="/portfolio-preview.png"
            alt="Emotional Portfolio Preview"
            width={500}
            height={400}
            className="rounded-2xl shadow-lg"
          />
          <div>
            <h2 className="text-3xl font-bold mb-4 text-gray-600">Your Emotional Portfolio</h2>
            <p className="text-gray-600 mb-6">
              View your Credit, Debit, and Emotional Balance at a glance.
              Understand which relationships energize you and which drain you.
            </p>
            <Link href="/auth">
              <Button className="bg-teal-600 text-white rounded-xl px-6 py-3 hover:bg-teal-700">
                Start Tracking
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Daily Nudges */}
      <section className="px-6 py-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-600">
          Daily Nudges
        </h2>
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { text: "Call a friend → +5 credits", icon: "📞" },
            { text: "Meditation 10 min → +8 credits", icon: "🧘" },
            { text: "Gratitude text → +4 credits", icon: "💌" },
            { text: "Evening prayer → +6 credits", icon: "🙏" },
          ].map((nudge, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center hover:shadow-md transition"
            >
              <div className="text-3xl mb-2">{nudge.icon}</div>
              <p className="text-gray-700">{nudge.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-600">
          What People Are Saying
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              quote:
                "I never realized which relationships were draining me until I saw my Emotional Index.",
              name: "Ananya, 29",
            },
            {
              quote:
                "The nudges helped me reconnect with myself and others. It feels like wealth, but emotional.",
              name: "Ravi, 34",
            },
            {
              quote:
                "I love the simplicity. It's like a financial investment app, but for my inner life!",
              name: "Meera, 27",
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center hover:shadow-md transition"
            >
              <p className="italic text-gray-700 mb-4">“{t.quote}”</p>
              <h4 className="font-semibold text-gray-900">{t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-gradient-to-r from-teal-300 to-blue-300 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">
          Start Investing in Emotional Wealth Today
        </h2>
        <Link href="/auth">
            <Button className="bg-teal-600 text-white rounded-xl px-6 py-3 hover:bg-teal-700">
              Start Tracking
            </Button>
        </Link>
        
      </footer>
    </main>
  );
}
