// app/blog/page.tsx

/*

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface Blog {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  created_at: string;
  cover_url?: string;
}

export default function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    async function fetchBlogs() {
      const { data, error } = await supabase
        .from<Blog>("blogs")
        .select("id, title, excerpt, slug, created_at, cover_url")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching blogs:", error);
      } else {
        setBlogs(data || []);
      }
    }
    fetchBlogs();
  }, []);

  return (
    <section className="px-6 py-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-10 text-gray-700">Latest Reflections</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {blogs.map((blog) => (
          <Link key={blog.id} href={`/blog/${blog.slug}`}>
            <div className="group rounded-lg border border-teal-100 hover:shadow-xl bg-white p-6 transition cursor-pointer flex flex-col gap-4">
              {blog.cover_url && (
                <img
                  src={blog.cover_url}
                  alt={blog.title}
                  className="object-cover h-40 w-full rounded-md mb-2"
                />
              )}
              <h2 className="text-2xl font-semibold text-teal-700 group-hover:underline">{blog.title}</h2>
              <p className="text-gray-600 mb-2">{blog.excerpt}</p>
              <span className="text-xs text-gray-400">
                {new Date(blog.created_at).toLocaleDateString()}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

*/

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface Blog {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  created_at: string;
  reading_time: number;
  categories: string[];
  cover_url?: string;
}

interface Category {
  id: string;
  name: string;
}

export default function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCategories() {
      const { data, error } = await supabase.from("categories").select("*");
      if (!error) setCategories(data || []);
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    async function fetchBlogs() {
      let query = supabase
        .from("blogs")
        .select(`
          id,
          slug,
          title,
          excerpt,
          created_at,
          reading_time,
          categories:categories(name)
        `)
        .order("created_at", { ascending: false });

      if (selectedCategory) {
        query = query.eq("categories.name", selectedCategory);
      }

      const { data, error } = await query;
      if (!error) {
        const blogsWithCats = (data || []).map((b: any) => ({
          ...b,
          categories: b.categories?.map((cat: any) => cat.name) || [],
        }));
        setBlogs(blogsWithCats);
      }
    }
    fetchBlogs();
  }, [selectedCategory]);

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8 text-gray-700">Latest Reflections</h1>

      {/* Categories Tabs */}
      <div className="flex gap-4 flex-wrap mb-10">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-2 rounded-full border ${
            selectedCategory === null
              ? "bg-teal-600 text-white border-teal-600"
              : "border-gray-300 text-gray-700 hover:bg-gray-100"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-4 py-2 rounded-full border ${
              selectedCategory === cat.name
                ? "bg-teal-600 text-white border-teal-600"
                : "border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Blog Cards List */}
      <div className="grid md:grid-cols-2 gap-8">
        {blogs.map((blog) => (
          <Link key={blog.id} href={`/blog/${blog.slug}`}>
            <div className="group rounded-lg border border-teal-100 hover:shadow-xl bg-white p-6 transition cursor-pointer flex flex-col gap-4">
              {blog.cover_url && (
                <img
                  src={blog.cover_url}
                  alt={blog.title}
                  className="object-cover h-40 w-full rounded-md mb-2"
                />
              )}
              <h2 className="text-2xl font-semibold text-teal-700 group-hover:underline">{blog.title}</h2>
              <div className="flex justify-between text-sm text-gray-500">
                <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                <span>{blog.reading_time} min read</span>
              </div>
              <p className="text-gray-600">{blog.excerpt}</p>
              <div className="flex space-x-2 text-xs text-teal-600">
                {blog.categories.map((cat) => (
                  <span key={cat} className="bg-teal-100 px-2 py-1 rounded">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
