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
    title: "Classical Mechanics",
    author: "Herbert Goldstein",
    price: 650,
    originalPrice: 1200,
    category: "Physics",
    condition: "Good + annotated",
    rarity: 3,
    note: "Best for advanced undergraduate mechanics. Chapters 1–4 heavily studied.",
    image: "/books/Images/men.png",
    video: "/books/videos/goldstein.mp4"
  },
  {
    id: 2,
    title: "Linear Algebra Done Right",
    author: "Sheldon Axler",
    price: 500,
    originalPrice: 900,
    category: "Mathematics",
    condition: "Very good",
    rarity: 3,
    note: "Ideal for conceptual understanding before functional analysis.",
    image: "/books/Images/men.png",
    video: "/books/videos/goldstein.mp4"
  }
];

export default function BooksPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', ...new Set(BOOKS.map(b => b.category))];

  const filtered = BOOKS.filter(book =>
    (category === 'All' || book.category === category) &&
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12">

      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/90 backdrop-blur-2xl rounded-4xl p-10 shadow-xl border border-amber-100 text-center"
      >
       <h1 className="font-serif text-4xl text-slate-900">
  The Reading Room
</h1>

<p className="text-slate-600 mt-3 max-w-xl mx-auto">
  A curated collection of pre-owned academic books for serious learners.
  Each copy has been personally studied, evaluated, and documented —
  including real condition previews and academic guidance.
</p>

      </motion.section>

      <section className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 lg:p-10 shadow-xl border border-amber-100 space-y-5 max-w-4xl mx-auto">
  
  <h2 className="font-serif text-2xl md:text-3xl text-slate-900 text-center">
    The Philosophy of the Reading Room
  </h2>

  <p className="text-slate-700 leading-relaxed">
    Reading is not only about absorbing information — it is about how the mind moves,
    slows, and integrates experience.
  </p>

  <p className="text-slate-700 leading-relaxed">
    When we read physical books and write by hand, the brain engages more deeply.
    Attention becomes steadier. Memory retention improves. Understanding becomes
    more embodied. Turning pages, underlining ideas, and writing reflections creates
    a physical relationship with knowledge that screens rarely reproduce.
  </p>

  <p className="text-slate-700 leading-relaxed">
    Digital reading is efficient. Physical reading is transformative.
  </p>

  <p className="text-slate-700 leading-relaxed">
    Every reused book is also an ecological decision. Extending the life of a book
    reduces waste, lowers environmental impact, and honours the material history of learning.
  </p>

  <p className="text-slate-700 leading-relaxed font-medium">
    A pre-owned book is not second-hand knowledge.
    It is knowledge that has already been lived with.
  </p>

  <div className="text-center pt-3 text-amber-700 font-serif">
    Deep cognition · Reflective learning · Ecological responsibility
  </div>

</section>


      {/* SEARCH + FILTER */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">

        <input
          placeholder="Search by title..."
          className="px-4 py-3 rounded-2xl border border-slate-200 w-full md:w-80"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl border ${
                category === cat
                  ? 'bg-amber-500 text-white'
                  : 'bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* BOOK GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {filtered.map(book => (

          <motion.div
            key={book.id}
            whileHover={{ y: -5 }}
            className="bg-white rounded-3xl shadow-lg border border-amber-100 overflow-hidden"
          >

            <div className="relative h-60">
              <Image src={book.image} alt={book.title} fill className="object-cover" />
            </div>
            {book.video && (
  <video
    controls
    className="w-full rounded-xl mt-3"
  >
    <source src={book.video} type="video/mp4" />
  </video>
)}


            <div className="p-6 space-y-3">

              <h3 className="font-serif text-lg text-slate-900">
                {book.title}
              </h3>

              <p className="text-sm text-slate-600">
                {book.author}
              </p>

              <span className="text-xs px-3 py-1 bg-amber-100 rounded-full">
                {book.condition}
              </span>

              <span className="text-xs px-3 py-1 bg-purple-100 rounded-full">
  Rarity R{book.rarity}


</span>


              <p className="text-sm text-slate-700">
                {book.note}
              </p>

              <div className="flex items-center gap-3 pt-2">
                <span className="text-xl font-semibold text-slate-900">
                  ₹{book.price}
                </span>

                {book.originalPrice && (
                  <span className="line-through text-slate-400">
                    ₹{book.originalPrice}
                  </span>
                )}
              </div>

              <a
                href={`https://wa.me/919540964715?text=I want to buy ${book.title}`}
                target="_blank"
                className="block text-center mt-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-xl font-medium"
              >
                Order on WhatsApp
              </a>

            </div>
          </motion.div>

        ))}

      </div>

      {/* RARITY EXPLANATION */}
<section className="text-center max-w-2xl mx-auto">
  <p className="text-sm text-slate-500">
    Rarity reflects availability in academic circulation.
    Higher score indicates harder-to-find editions, limited prints,
    or books with significant scholarly value.
  </p>
</section>


{/* COMMUNITY ACTIONS */}
<div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

  {/* REQUEST BOOK */}
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 shadow-xl border border-amber-100 text-center space-y-4"
  >
    <h2 className="font-serif text-2xl text-slate-900">
      Request a Book
    </h2>

    <p className="text-slate-600">
      Searching for a specific academic title?  
      Tell us what you need — we actively source books
      based on reader demand.
    </p>

    <a
      href="https://docs.google.com/forms/d/1rcp9smLef7JKdLZ5NikosndXGnrgsSizWuMvSFlKp9w/edit"
      target="_blank"
      className="inline-block mt-4 px-6 py-3 bg-gradient-to-r from-indigo-400 to-indigo-400 text-white rounded-2xl font-medium shadow-lg hover:shadow-xl transition"
    >
      Submit Book Request
    </a>
  </motion.section>


  {/* DONATE / SELL */}
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white/90 backdrop-blur-2xl rounded-4xl p-8 shadow-xl border border-amber-100 text-center space-y-4"
  >
    <h2 className="font-serif text-2xl text-slate-900">
      Donate or Sell Books
    </h2>

    <p className="text-slate-600">
      Give your academic books a second life.  
      We accept donations, refurbish them and put them for sale.  We also purchase quality titles
      for redistribution to serious learners.
    </p>

    <a
      href="https://docs.google.com/forms/d/1IUbG1dcZ4BSLEiKShaV8TIowPHavPhbVJFgZ-zKQSjI/edit"
      target="_blank"
      className="inline-block mt-4 px-6 py-3 bg-gradient-to-r from-indigo-400 to-indigo-400 text-white rounded-2xl font-medium shadow-lg hover:shadow-xl transition"
    >
      Offer Your Books
    </a>
  </motion.section>

</div>


    </div>
  );
}
