'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

type Book = {
  id: number;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  category: string;
  condition: string;
  rarity: number;
  note: string;
  image: string;
  video?: string;
};

const BOOKS: Book[] = [
  {
    id: 1,
    title: "Digital Image Processing, Second Edition (Paperback)",
    author: "Rafael Gonzalez and Richard Woods",
    price: 550,
    originalPrice: 770,
    category: "Image Processing",
    condition: "Good + annotated",
    rarity: 3,
    note: "A classic text for undergraduate students interested in spatial and frequency domain image processing.",
    image: "/books/Images/Gonzalez_Image.jpeg",
    video: "/books/videos/Gonzalez_Video.mp4"
  },
  {
    id: 2,
    title: "Group theory in a nutshell for physicists (Hardcover)",
    author: "A. Zee",
    price: 1100,
    originalPrice: 5886,
    category: "Physics",
    condition: "Very good",
    rarity: 3,
    note: "Conceptual gateway to symmetry, representation theory, and modern theoretical physics.",
    image: "/books/Images/Zee_Image.jpeg",
    video: "/books/videos/Zee_Video.mp4"
  }
];

function rarityLabel(r: number) {
  if (r === 1) return "COMMON CIRCULATION";
  if (r === 2) return "LIMITED ACADEMIC USE";
  if (r === 3) return "RARE SCHOLARLY TEXT";
  if (r === 4) return "HARD TO OBTAIN";
  return "ARCHIVAL EDITION";
}

function rarityStyle(r: number) {
  if (r === 1) return "border-gray-400 text-gray-600";
  if (r === 2) return "border-green-700 text-green-800";
  if (r === 3) return "border-amber-700 text-amber-900";
  if (r === 4) return "border-stone-700 text-stone-900";
  return "border-black text-black font-semibold";
}

export default function BooksPage() {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...new Set(BOOKS.map(b => b.category))];

  const filtered = BOOKS.filter(book =>
    (category === 'All' || book.category === category) &&
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div
      className="min-h-screen space-y-14 px-4 md:px-8 py-10"
      style={{
        background: "#f7f1e3"
      }}
    >

      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto text-center space-y-4"
      >
        <h1 className="text-5xl text-[#2f2a24] tracking-wide"
          style={{ fontFamily: "serif" }}
        >
          The Reading Room
        </h1>

        <p className="text-[#6b6257] leading-relaxed max-w-xl mx-auto">
          A curated archive of pre-owned academic books for serious learners.
          Each volume is studied, evaluated, and documented — including
          real condition verification and scholarly guidance.
        </p>

        <div className="text-sm text-[#8c6b2a] tracking-widest">
          KNOWLEDGE · CONTINUITY · SUSTAINIBILITY
        </div>
      </motion.section>


      {/* SEARCH */}
      <div className="flex flex-col md:flex-row gap-4 justify-between max-w-6xl mx-auto">

        <input
          placeholder="Search catalogue..."
          className="px-4 py-3 rounded-xl border border-[#e6dcc8] bg-[#fbf7ee]"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full border text-sm tracking-wide ${
                category === cat
                  ? 'bg-[#c89b3c] text-white'
                  : 'bg-[#fbf7ee]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>


      {/* BOOK GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">

        {filtered.map(book => (

          <motion.div
            key={book.id}
            whileHover={{ y: -4 }}
            className="bg-[#fbf7ee] border border-[#e6dcc8] rounded-2xl overflow-hidden"
          >

            <div className="relative h-64 bg-[#f3ead7] flex items-center justify-center p-4">
  <Image
    src={book.image}
    alt={book.title}
    width={300}
    height={400}
    className="object-contain h-full w-auto"
  />
</div>


            {book.video && (
              <div className="px-4 pt-4">
                <div className="text-[11px] tracking-widest border border-amber-700 text-amber-900 inline-block px-3 py-1 rounded-full mb-2">
                  ✓ REAL CONDITION VIDEO VERIFIED
                </div>
                <video
                    controls
                    preload="metadata"
                    className="w-full rounded-lg"
                >
                    <source src={book.video} type="video/mp4" />
                </video>

              </div>
            )}

            <div className="p-6 space-y-4">

              {/* RARITY */}
              <div className={`text-[11px] tracking-widest px-3 py-1 rounded-full border inline-block ${rarityStyle(book.rarity)}`}>
                {rarityLabel(book.rarity)}
              </div>

              <h3 className="text-xl text-[#2f2a24]" style={{ fontFamily: "serif" }}>
                {book.title}
              </h3>

              <p className="text-sm text-[#6b6257]">
                {book.author}
              </p>

              <div className="text-xs tracking-widest text-[#6b6257]">
                CONDITION · {book.condition}
              </div>

              {/* SCHOLAR NOTE */}
              <div className="border-l-2 border-[#e6dcc8] pl-4 italic text-[#6b6257] text-sm">
                <div className="text-xs uppercase tracking-widest mb-1">
                  Reader’s Study Note
                </div>
                {book.note}
              </div>

              {/* PRICE */}
              <div className="flex items-center gap-3">
                <span className="text-2xl text-[#2f2a24] font-semibold">
                  ₹{book.price}
                </span>
                {book.originalPrice && (
                  <span className="line-through text-[#a59b8e]">
                    ₹{book.originalPrice}
                  </span>
                )}
              </div>

              <a
                href={`https://wa.me/919540964715?text=I want to buy ${book.title}`}
                target="_blank"
                className="block text-center mt-3 bg-[#2f2a24] text-white py-3 rounded-xl tracking-wide">
                Reserve This Copy
              </a>

            </div>
          </motion.div>
        ))}

      </div>


      {/* COMMUNITY */}
      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto pt-6">

        <div className="bg-[#fbf7ee] border border-[#e6dcc8] rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-2xl" style={{ fontFamily: "serif" }}>
            Request a Book
          </h2>
          <p className="text-[#6b6257]">
            Tell us what you are searching for.
            We actively source books based on reader demand.
          </p>
          <a href="https://docs.google.com/forms/d/1rcp9smLef7JKdLZ5NikosndXGnrgsSizWuMvSFlKp9w/edit"
            target="_blank"
            className="inline-block bg-[#c89b3c] text-white px-6 py-3 rounded-xl">
            Submit Request
          </a>
        </div>

        <div className="bg-[#fbf7ee] border border-[#e6dcc8] rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-2xl" style={{ fontFamily: "serif" }}>
            Donate or Sell Books
          </h2>
          <p className="text-[#6b6257]">
            Give your academic books a second intellectual life.
          </p>
          <a href="https://docs.google.com/forms/d/1IUbG1dcZ4BSLEiKShaV8TIowPHavPhbVJFgZ-zKQSjI/edit"
            target="_blank"
            className="inline-block bg-[#2f2a24] text-white px-6 py-3 rounded-xl">
            Offer Books
          </a>
        </div>

      </div>

    </div>
  );
}
