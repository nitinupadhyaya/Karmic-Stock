import { supabase } from '@/lib/supabaseClient';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';
import type { Database } from '@/types/supabase';

type BlogRow = Database['public']['Tables']['blogs']['Row'];

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function fetchBlogBySlug(slug: string): Promise<BlogRow | null> {
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    console.error('Error fetching blog:', error);
    return null;
  }
  return data;
}

async function fetchMarkdownFromGitHub(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`Failed to fetch markdown from ${url}, status ${res.status}`);
      return null;
    }
    return await res.text();
  } catch (error) {
    console.error('Error fetching markdown from GitHub:', error);
    return null;
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;  // <-- await here because params is a promise.

  const blog = await fetchBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const markdown = await fetchMarkdownFromGitHub(blog.source_url);

  if (!markdown) {
    return <p>Failed to load blog content.</p>;
  }

  return (
    <article className="prose max-w-3xl mx-auto p-6">
      {blog.cover_url && (
        <img src={blog.cover_url} alt={blog.title} className="mb-6 rounded" />
      )}
      <h1>{blog.title}</h1>
      {blog.excerpt && <p className="text-gray-600">{blog.excerpt}</p>}
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </article>
  );
}
