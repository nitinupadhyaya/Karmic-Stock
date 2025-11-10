"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Inter } from "next/font/google";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

const inter = Inter({ subsets: ["latin"] });

const stepVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Home() {
  const router = useRouter();

  const handleStartTracking = async () => {
    const { data } = await supabase.auth.getSession();
    if (data?.session) {
      router.push("/dashboard");
    } else {
      router.push("/auth");
    }
  };

  const handleBhakti = async () => {
    const { data } = await supabase.auth.getSession();
    if (data?.session) {
      router.push("/bhakti");
    } else {
      router.push("/auth");
    }
  };

  return (
    <main className={`${inter.className} bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-500`}>
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-28 bg-gradient-to-b from-white to-teal-50 dark:from-black dark:to-teal-900">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl text-text-light dark:text-text-dark"
        >
          Invest in Relationships. <br /> Build Lasting Emotional Wealth.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl max-w-2xl mx-auto mt-6 text-text-light dark:text-text-dark"
        >
          Track, balance, and grow your emotional wealth just like a portfolio.
          Build stronger bonds with Self, Others, and with the Divine.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex gap-4 mt-8 flex-wrap justify-center"
        >
          <Button onClick={handleBhakti} className="btn-primary">
            Enter Bhakti Loop 🕉️
          </Button>
          <Link href="/blog">
            <Button variant="outline" className="btn-outline">
              Read Our Blogs
            </Button>
          </Link>
          <Link href="/focus-dashboard">
            <Button className="btn-primary">
              🔍 Try Focus Dashboard (Beta)
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Hero Illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="mt-12 flex justify-center"
      >
        <svg width="500" height="300" viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration showing emotional connection">
          {/* Background glow */}
          <circle cx="250" cy="220" r="90" fill="teal" opacity="0.1">
            <animate attributeName="r" values="85;95;85" dur="6s" repeatCount="indefinite" />
          </circle>

          {/* Meditation person */}
          <circle cx="250" cy="180" r="30" fill="#2563EB" />
          <rect x="235" y="210" width="30" height="40" rx="15" fill="#2563EB" />

          {/* Left person (phone) */}
          <circle cx="120" cy="160" r="20" fill="#14B8A6" />
          <rect x="105" y="180" width="30" height="50" rx="10" fill="#14B8A6" />
          <rect x="110" y="155" width="8" height="15" fill="black" />

          {/* Right person (reading) */}
          <circle cx="380" cy="160" r="20" fill="#9333EA" />
          <rect x="365" y="180" width="30" height="50" rx="10" fill="#9333EA" />
          <rect x="372" y="150" width="16" height="12" fill="white" stroke="black" />

          {/* Connecting line */}
          <path d="M120 160 C200 80, 300 80, 380 160" stroke="#CBD5E1" strokeWidth="2" fill="none">
            <animate attributeName="stroke-dasharray" values="0,600;600,0" dur="6s" repeatCount="indefinite" />
          </path>

          {/* Floating particles */}
          <circle cx="200" cy="80" r="4" fill="gold">
            <animate attributeName="cy" values="80;70;80" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="60" r="4" fill="gold">
            <animate attributeName="cy" values="60;50;60" dur="5s" repeatCount="indefinite" />
          </circle>
        </svg>
      </motion.div>

      {/* User Flow Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 space-y-24">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stepVariants}
          className="text-3xl md:text-4xl font-bold text-center text-text-light dark:text-text-dark mb-12"
        >
          Your Journey: Step by Step
        </motion.h2>

        {[{
          title: "Step 1: Choose A Habit",
          description: "Track your chosen habit for 6 days to start building momentum toward emotional wealth."
        }, {
          title: "Step 2: Unlock New Habits",
          description: "As you progress and complete habits, new ones unlock, giving you more growth choices."
        }, {
          title: "Step 3: Reflect on Daily Verse",
          description: "Take a moment to reflect on a verse each day to earn bonus credits towards your habits."
        }, {
          title: "Step 4: View Your Portfolio",
          description: "Watch your habit stocks grow in your personalized emotional portfolio dashboard."
        }].map(({ title, description }, idx) => (
          <motion.div
            key={idx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={stepVariants}
            className="p-8 bg-surface-light dark:bg-surface-dark rounded-xl shadow-card border border-gray-100 dark:border-gray-700 text-center"
          >
            <h3 className="text-2xl font-semibold text-brand mb-4">{title}</h3>
            <p className="max-w-md mx-auto text-text-light dark:text-text-dark">
              {description}
            </p>
            {idx < 3 && (
              <div className="mt-6">
                <ChevronDownIcon className="mx-auto h-8 w-8 text-brand animate-bounce" />
              </div>
            )}
          </motion.div>
        ))}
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
            <h2 className="text-3xl font-bold mb-4 text-text-light dark:text-text-dark">
              Your Emotional Portfolio
            </h2>
            <p className="text-text-light dark:text-text-dark mb-6 max-w-lg">
              View your Credit, Debit, and Emotional Balance at a glance.
              Understand which relationships energize you and which drain you.
            </p>
            <Link href="/auth">
              <Button className="btn-primary">
                Start Tracking
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-text-light dark:text-text-dark">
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
              className="bg-surface-light dark:bg-surface-dark p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm text-center hover:shadow-md transition"
            >
              <p className="italic text-text-light dark:text-text-dark mb-4">“{t.quote}”</p>
              <h4 className="font-semibold text-text-light dark:text-text-dark">{t.name}</h4>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}



