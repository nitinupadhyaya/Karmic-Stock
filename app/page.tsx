"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { Inter } from "next/font/google";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/solid"; // You can add heroicons for arrows if installed
// import PuzzleSVG from './PuzzleSVG';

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
          Our self-help modules fuse Indian knowledge systems with Psychology for emotional healing.
          We help you build stronger bonds with the self, others, and with the divine.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex gap-4"
        >
            {/*
            <Button onClick={handleStartTracking}
              className="bg-teal-600 text-white rounded-xl px-6 py-3 hover:bg-teal-700">
              Start Tracking
            </Button>
            */}
           <Link
              href="/auth"
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Start 8-Week Program ₹999
            </Link>
          {/*
            <Button onClick={handleBhakti}
              className="bg-amber-600 text-white rounded-xl px-6 py-3 hover:bg-amber-700">
              Breakup grief healing module
            </Button>
          */}  
          {/*
          <Link href="/blog">
            <Button variant="outline" className="rounded-xl px-6 py-3 border-teal-600 text-teal-600 hover:bg-teal-100">
              Read Our Blogs
            </Button>
          </Link>
          
          <Link href="/focus-dashboard" className="mt-4 inline-block bg-amber-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition">
  🔍        Try Focus Dashboard (Beta)
          </Link>
          */}
        </motion.div>
        {/* Hero SVG illustration unchanged */}
      </section>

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
     

      {/* User Flow Section */}
      <section className="max-w-3xl mx-auto px-6 py-20 space-y-28">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stepVariants}
          className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-12"
        >
          Break Grief Module: Your 8 Weeks Journey
        </motion.h2>

        {/* Step 1 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={stepVariants}
          className="p-8 bg-white rounded-xl shadow-lg border text-center"
        >
          <h3 className="text-2xl font-semibold text-amber-600 mb-4">Weeks 1-2: Stabilize</h3>
          <p className="max-w-md mx-auto text-gray-600">
            Manage acute emotional overwhelm. Grounding from Indian wisdom systems.
          </p>
          <div className="mt-6">
            <ChevronDownIcon className="mx-auto h-8 w-8 text-amber-600 animate-bounce" />
          </div>
        </motion.div>

        {/* Step 2 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={stepVariants}
          className="p-8 bg-white rounded-xl shadow-lg border text-center"
        >
          <h3 className="text-2xl font-semibold text-amber-600 mb-4">Weeks 3-4: Narrative & Acceptance</h3>
          <p className="max-w-md mx-auto text-gray-600">
            Process your breakup story realistically. Distinguish fantasy from reality using ancient Indian relationship wisdom.
          </p>
          <div className="mt-6">
            <ChevronDownIcon className="mx-auto h-8 w-8 text-amber-600 animate-bounce" />
          </div>
        </motion.div>

        {/* Step 3 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={stepVariants}
          className="p-8 bg-white rounded-xl shadow-lg border text-center"
        >
          <h3 className="text-2xl font-semibold text-amber-600 mb-4">Weeks 5-6: Attachment Release</h3>
          <p className="max-w-md mx-auto text-gray-600">
            Break emotional loops. Trigger mapping + cognitive reframing rooted in Indian knowledge of non-attachment.
          </p>
          <div className="mt-6">
            <ChevronDownIcon className="mx-auto h-8 w-8 text-amber-600 animate-bounce" />
          </div>
        </motion.div>

        {/* Step 4 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={stepVariants}
          className="p-8 bg-white rounded-xl shadow-lg border text-center"
        >
          <h3 className="text-2xl font-semibold text-amber-600 mb-4">Weeks 7-8: Self Reclamation</h3>
          <p className="max-w-md mx-auto text-gray-600">
            Rebuild identity apart from the relationship. Dharma discovery + values clarification from ancient wisdom.
          </p>
          <div className="mt-6">
            <ChevronDownIcon className="mx-auto h-8 w-8 text-amber-600 animate-bounce" />
          </div>
        </motion.div>

        {/* Step 5 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={stepVariants}
          className="p-8 bg-white rounded-xl shadow-lg border text-center"
        >
          <h3 className="text-2xl font-semibold text-amber-600 mb-4">Weeks 8+: Forward Direction</h3>
          <p className="max-w-md mx-auto text-gray-600">
            90-day life plan + healthy boundaries. Fusion of Indian wisdom systems + modern psychology for lasting clarity.
          </p>
        </motion.div>
      </section>

      {/* Original How it Works Section */}
      {/* ...keep your existing How It Works and other sections unchanged */}

      {/* Emotional Portfolio Preview */}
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
              8-week structured path fusing ancient Indian knowledge systems with modern psychology. From heartbreak's attachment pain to emotional freedom and life clarity.
            </p>
            <Link href="/auth">
              <Button className="bg-teal-600 text-white rounded-xl px-6 py-3 hover:bg-teal-700">
                Start Free Trial Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Daily Nudges, Testimonials and Footer stay as they are too */}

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

       {/* CTA Section */}
        <section id="join" className="py-20 px-6 md:px-12 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-light mb-6"
            >
              Ready for Relief?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg mb-10 max-w-xl mx-auto leading-relaxed"
            >
              8-week program. Lifetime access. Money-back guarantee if not satisfied after Week 2.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
                  
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-8 max-w-sm mx-auto">
            <Link
              href="/auth"
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Pay ₹999 → Start Today
                
            </Link>
          </div>
              <p className="mt-6 text-sm opacity-90 max-w-lg mx-auto leading-relaxed">
                * We offer supportive guidance and are not a substitute for clinical therapy.
              </p>
            </motion.div>
          </div>
        </section>

    </main>
  );
}


