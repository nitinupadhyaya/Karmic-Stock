'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/reveal';
import Image from 'next/image';
import Link from 'next/link';

interface NewsItem {
  title: string;
  description: string;
  imageUrl: string;
  url: string;
  source: string;
}

interface AIInsight {
  insight: string;
  genZTerm: string;
  genZMeaning: string;
}

export default function RelationshipInsight() {
  const [news, setNews] = useState<NewsItem | null>(null);
  const [aiInsight, setAIInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNewsAndInsight() {
      try {
        // 1️⃣ Fetch latest curated news from GROQ API
        const res = await fetch('/api/news'); // your API route returning latest news object
        const data: NewsItem = await res.json();
        setNews(data);

        // 2️⃣ Generate AI insight + trending Gen Z term
        const prompt = `
You are a relationship coach. 
Read this article: "${data.title} — ${data.description}"
1. Give a concise 1–2 sentence insight about emotional awareness, dating safety, or relationship clarity.
2. Pick one trending Gen Z relationship slang term from the text and explain it in one sentence.

Return JSON like:
{ "insight": "...", "genZTerm": "...", "genZMeaning": "..." }
        `;

        const aiRes = await fetch('/api/ai-insight', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt }),
        });
        const aiData: AIInsight = await aiRes.json();
        setAIInsight(aiData);
      } catch (err) {
        console.error('Error fetching news/AI insight:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchNewsAndInsight();
  }, []);

  if (loading || !news || !aiInsight) return null;

  return (
    <Reveal>
      <section className="max-w-4xl mx-auto px-6 py-16 bg-white/80 backdrop-blur-xl border border-amber-200/30 rounded-3xl shadow-lg">
        <h3 className="text-amber-700 font-serif text-2xl mb-6 text-center">
          💡 Relationship Insight of the Week
        </h3>

        {/* News Image */}
        {news.imageUrl && (
          <div className="relative w-full h-60 md:h-80 mb-6 rounded-xl overflow-hidden shadow-md">
            <Image
              src={news.imageUrl}
              alt={news.title}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>
        )}

        {/* News Title */}
        <motion.a
          href={news.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block mb-4 text-slate-900 font-semibold text-center text-lg md:text-xl hover:underline"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {news.title}
        </motion.a>

        {/* News Description */}
        <motion.p
          className="text-sm text-slate-600 mb-6 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {news.description}
        </motion.p>

        {/* AI Insight */}
        <motion.div
          className="text-center text-slate-700 mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="font-semibold text-amber-600 mb-1">Key Insight:</p>
          <p className="italic">{aiInsight.insight}</p>
        </motion.div>

        {/* Gen Z Term */}
        <motion.div
          className="text-center text-slate-700"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="font-semibold text-rose-600 mb-1">Gen Z Term Explained:</p>
          <p>
            <span className="font-bold">{aiInsight.genZTerm}</span>: {aiInsight.genZMeaning}
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link
            href="/explain-me"
            className="inline-block mt-4 px-6 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-xl font-semibold hover:shadow-lg transition"
          >
            Learn more insights
          </Link>
        </motion.div>
      </section>
    </Reveal>
  );
}
