import Link from "next/link";
import VideoEmbed from "./VideoEmbed";

type Post = { slug: string; title: string; excerpt?: string };
type Video = { id: string; title: string; published: string };

// Edit these to update the book card.
const BOOK = {
  title: "The Gita and the Vishnu Sahasranama, in dialogue",
  blurb:
    "A book in progress on everyday human struggles, read through two timeless texts.",
  href: "/blog",
  cta: "Follow the book",
};

const CHANNEL_URL = "https://www.youtube.com/@TheRelationshipsLabs";

function decode(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

// Reads the newest upload from the channel's public RSS feed.
// Set YOUTUBE_CHANNEL_ID in .env.local (it starts with "UC").
async function getLatestVideo(): Promise<Video | null> {
  const channelId = process.env.YOUTUBE_CHANNEL_ID;
  if (!channelId) return null;
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const xml = await res.text();
    const m = xml.match(
      /<entry>[\s\S]*?<yt:videoId>(.*?)<\/yt:videoId>[\s\S]*?<title>(.*?)<\/title>[\s\S]*?<published>(.*?)<\/published>/
    );
    return m ? { id: m[1], title: decode(m[2]), published: m[3] } : null;
  } catch {
    return null;
  }
}

// Pass your newest essay from your existing blog data: <FeaturedSection post={latest} />
export default async function FeaturedSection({ post }: { post?: Post }) {
  const video = await getLatestVideo();

  return (
    <section id="latest" className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="font-serif text-3xl text-neutral-900 md:text-4xl">
        Latest from the Lab
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-[1.4fr_1fr]">
        {/* Video */}
        <div>
          {video ? (
            <>
              <VideoEmbed id={video.id} title={video.title} />
              <p className="mt-4 text-sm text-neutral-500">
                Latest video ·{" "}
                {new Date(video.published).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </p>
              <h3 className="mt-1 font-serif text-xl text-neutral-900">
                {video.title}
              </h3>
            </>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl bg-emerald-50 p-8 text-center">
              <p className="font-serif text-xl text-neutral-900">
                New videos on air, minds and relationships
              </p>
              <a
                href={CHANNEL_URL}
                className="mt-5 rounded-full bg-emerald-700 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-800"
              >
                Watch on YouTube
              </a>
            </div>
          )}
        </div>

        {/* Essay and book */}
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl bg-emerald-50 p-7">
            <p className="text-sm text-emerald-800">Latest essay</p>
            <h3 className="mt-2 font-serif text-xl text-neutral-900">
              {post ? post.title : "Reflections on relationships and the places we live"}
            </h3>
            {post?.excerpt && (
              <p className="mt-2 leading-7 text-neutral-600">{post.excerpt}</p>
            )}
            <Link
              href={post ? `/blog/${post.slug}` : "/blog"}
              className="mt-4 inline-block text-sm font-medium text-emerald-700 hover:underline"
            >
              {post ? "Read the essay" : "Browse the essays"}
            </Link>
          </div>

          <div className="rounded-3xl bg-orange-50 p-7">
            <p className="text-sm text-orange-800">Book in progress</p>
            <h3 className="mt-2 font-serif text-xl text-neutral-900">
              {BOOK.title}
            </h3>
            <p className="mt-2 leading-7 text-neutral-600">{BOOK.blurb}</p>
            <Link
              href={BOOK.href}
              className="mt-4 inline-block text-sm font-medium text-orange-800 hover:underline"
            >
              {BOOK.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}