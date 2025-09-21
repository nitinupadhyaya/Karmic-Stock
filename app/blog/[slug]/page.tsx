/*
"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface Blog {
  id: string;
  slug: string;
  title: string;
  content: string;
  spiritual_reflection?: string;
}

// Function to get current user id via Supabase Auth
const getUserId = async (): Promise<string | null> => {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return data.user.id;
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<Blog | null>(null);
  const [reading, setReading] = useState(false);
  const [canEarn, setCanEarn] = useState(false);
  const [loadingRead, setLoadingRead] = useState(false);

  useEffect(() => {
    if (!slug) return;

    async function fetchPost() {
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("slug", slug)
        .single();
      if (error) {
        console.error("Error loading blog:", error.message);
      } else {
        setPost(data as Blog);
      }
    }
    fetchPost();
  }, [slug]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (reading) {
      timer = setTimeout(() => {
        setCanEarn(true);
      }, 6 * 60 * 1000); // 6 minutes timer
    }
    return () => clearTimeout(timer);
  }, [reading]);

  const handleReadClick = async () => {
    if (!post) return;
    setLoadingRead(true);

    const user_id = await getUserId();
    if (!user_id) {
      alert("You must be logged in to earn credits.");
      setLoadingRead(false);
      return;
    }

    try {
      await supabase.from("blog_reads").insert([
        {
          user_id,
          blog_id: post.id,
          read_at: new Date(),
          duration: 360, // 6 minutes in seconds
          credits: 5, // number of credits to add
        },
      ]);
      // Optionally update the user's wallet credits here or trigger a function
      alert("Credits earned! Thank you for reflecting.");
    } catch (err) {
      console.error("Error saving blog read:", err);
    }
    setLoadingRead(false);
  };

  if (!post) {
    return (
      <main className="max-w-3xl mx-auto p-6">
        <p>Loading blog post...</p>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto py-12 px-6 prose prose-teal">
      <h1>{post.title}</h1>
      <article dangerouslySetInnerHTML={{ __html: post.content }}></article>

      <div className="mt-6 mb-8">
        {!reading ? (
          <button
            onClick={() => setReading(true)}
            className="px-6 py-3 rounded-xl bg-teal-600 text-white"
          >
            Start Reading
          </button>
        ) : !canEarn ? (
          <p className="text-gray-500">Keep reading... Timer in progress</p>
        ) : (
          <button
            onClick={handleReadClick}
            disabled={loadingRead}
            className="px-6 py-3 rounded-xl bg-blue-600 text-white disabled:opacity-50"
          >
            {loadingRead ? "Saving..." : "Read & Reflect (Earn Credits)"}
          </button>
        )}
      </div>

      {canEarn && post.spiritual_reflection && (
        <section className="p-4 rounded-lg bg-teal-50 border border-teal-300">
          <h2 className="font-semibold text-teal-700 mb-2">Spiritual Reflection</h2>
          <p>{post.spiritual_reflection}</p>
        </section>
      )}
    </main>
  );
}
*/

"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

interface Blog {
  id: string;
  slug: string;
  title: string;
  content: string;
  spiritual_reflection?: string;
  categories?: string[];
  created_at?: string;
  reading_time?: number;
}

const getUserId = async (): Promise<string | null> => {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return data.user.id;
};

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<Blog | null>(null);
  const [recentPosts, setRecentPosts] = useState<Blog[]>([]);

  const [reading, setReading] = useState(false);
  const [canEarn, setCanEarn] = useState(false);
  const [loadingRead, setLoadingRead] = useState(false);

  useEffect(() => {
    if (!slug) return;

    async function fetchPost() {
      const { data, error } = await supabase
        .from("blogs")
        .select(`
          *,
          categories:categories(name)
        `)
        .eq("slug", slug)
        .single();
      if (error) {
        console.error(error);
      } else {
        // Define the correct type at the top
        interface Category { name: string }
        const categories = (data?.categories || []).map((cat: Category) => cat.name);
        setPost({ ...data, categories });
      }
    }

    async function fetchRecent() {
      const { data, error } = await supabase
        .from("blogs")
        .select("slug, title")
        .order("created_at", { ascending: false })
        .limit(5);
      if (!error) setRecentPosts(data || []);
    }

    fetchPost();
    fetchRecent();
  }, [slug]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (reading) {
      timer = setTimeout(() => {
        setCanEarn(true);
      }, 6 * 60 * 1000);
    }
    return () => clearTimeout(timer);
  }, [reading]);

  const handleReadClick = async () => {
    if (!post) return;
    setLoadingRead(true);

    const user_id = await getUserId();
    if (!user_id) {
      alert("You must be logged in to earn credits.");
      setLoadingRead(false);
      return;
    }

    try {
      await supabase.from("blog_reads").insert([
        {
          user_id,
          blog_id: post.id,
          read_at: new Date(),
          duration: 360, // 6 minutes in seconds
          credits: 5,
        },
      ]);
      alert("Credits earned! Thank you for reflecting.");
    } catch (err) {
      console.error("Error saving blog read:", err);
    }
    setLoadingRead(false);
  };

  if (!post) return <div>Loading...</div>;

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
      {/* Main content */}
      <section className="md:col-span-3 prose prose-teal max-w-none">
        {/* Publish date, reading time, categories */}
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
          {post.created_at && <span>{new Date(post.created_at).toLocaleDateString()}</span>}
          {post.reading_time !== undefined && <span>{post.reading_time} min read</span>}
          {post.categories && post.categories.length > 0 && (
            <div className="flex space-x-2">
              {post.categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/blog?category=${encodeURIComponent(cat)}`}
                  className="bg-teal-100 px-2 py-1 rounded-full text-teal-700"
                >
                  {cat}
                </Link>
              ))}
            </div>
          )}
        </div>
        
        <h1>{post.title}</h1>
        <article dangerouslySetInnerHTML={{ __html: post.content }} />

        
        <div className="mb-8">
          {!reading ? (
            <button
              onClick={() => setReading(true)}
              className="px-6 py-3 rounded-xl bg-teal-600 text-white"
            >
              Start Reading
            </button>
          ) : !canEarn ? (
            <p className="text-gray-500">Keep reading... Timer in progress</p>
          ) : (
            <button
              onClick={handleReadClick}
              disabled={loadingRead}
              className="px-6 py-3 rounded-xl bg-blue-600 text-white disabled:opacity-50"
            >
              {loadingRead ? "Saving..." : "Read & Reflect (Earn Credits)"}
            </button>
          )}
        </div>

        {canEarn && post.spiritual_reflection && (
          <section className="p-4 rounded-lg bg-teal-50 border border-teal-300">
            <h2 className="font-semibold text-teal-700 mb-2">Spiritual Reflection</h2>
            <p>{post.spiritual_reflection}</p>
          </section>
        )}
      </section>

      {/* Sidebar */}
      <aside className="hidden md:block border border-gray-200 p-4 rounded-xl h-fit shadow-sm">
        <div className="mb-6">
          <Link href="/auth">
            <button className="w-full px-6 py-3 rounded-xl bg-teal-600 text-white hover:bg-teal-700">
              Start Tracking
            </button>
          </Link>
        </div>

        <h2 className="text-xl font-semibold mb-4">Recent Posts</h2>
        <ul className="space-y-3">
          {recentPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="text-teal-600 hover:underline">
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </main>
  );
}



