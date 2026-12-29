
import Link from "next/link";
import Image from "next/image";
import VideoEmbed from "./VideoEmbed";

type Post = {
  slug: string;
  title: string;
  excerpt?: string;
};

const BOOK = {
  title: "The Song and the Thousand Names",
  subtitle:
    "The Bhagavad Gita, Vishnu Sahasranama and modern physics",
  blurb:
    "What happens when two timeless Indian texts enter into a dialogue with modern scientific thought? This book explores questions of consciousness, identity, action and the nature of reality through the Bhagavad Gita, the Vishnu Sahasranama and ideas from physics.",
  image: "/books/Vishnu-Gita-front-cover.png",
  href: "https://amzn.in/d/04rROPKt",
};

const FEATURED_VIDEO = {
  id: "FU_VSVb_rDs",
  title: "A conversation from The Relationships Lab",
  description:
    "Watch our latest featured conversation and explore the ideas, questions and perspectives we share through our YouTube channel.",
};

const CHANNEL_URL =
  "https://www.youtube.com/@TheRelationshipsLabs";

export default function FeaturedSection({
  post,
}: {
  post?: Post;
}) {
  return (
    <section
      id="latest"
      className="bg-[#FBF8F0] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-16 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.25em] text-[#A5A88A]">
            IDEAS · CONVERSATIONS · PUBLICATIONS
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal text-[#77775E] md:text-5xl">
            Latest from the Lab
          </h2>

          <p className="mt-5 text-base leading-8 text-neutral-600 md:text-lg">
            A space for the things we're thinking about,
            creating and sharing — through books, videos
            and writing.
          </p>

          <div className="mt-7 h-px w-16 bg-[#D98273]" />
        </div>

        {/* 01 — Book */}
        <article className="border-t border-[#A5A88A]/40 py-12 md:py-16">
          <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">

            {/* Cover */}
            <div className="flex justify-center">
              <div className="relative w-56 sm:w-64 md:w-72">
                <div className="absolute -inset-6 rounded-full bg-[#D98273]/10 blur-2xl" />

                <div className="relative overflow-hidden rounded-sm shadow-[0_20px_45px_rgba(65,55,35,0.2)] transition-transform duration-500 hover:-translate-y-2">
                  <Image
                    src={BOOK.image}
                    alt={`Cover of ${BOOK.title}`}
                    width={1461}
                    height={1998}
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D98273]">
                01 · A new publication
              </p>

              <h3 className="mt-5 font-serif text-3xl leading-tight text-[#77775E] md:text-4xl">
                {BOOK.title}
              </h3>

              <p className="mt-4 font-serif text-lg italic leading-8 text-[#A5A88A]">
                {BOOK.subtitle}
              </p>

              <p className="mt-6 leading-8 text-neutral-600">
                {BOOK.blurb}
              </p>

              <p className="mt-5 leading-8 text-neutral-600">
                Bringing philosophy and physics into conversation,
                the book invites readers to approach ancient wisdom
                with curiosity, intellectual openness and reflection.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span className="rounded-full bg-[#77775E] px-6 py-3 text-sm font-medium text-white">
                  
              

                <Link
                  href={BOOK.href}
                  className="text-sm font-medium text-white transition hover:text-[#D98273]"
                >
                  Available on Kindle
                </Link>
                </span>
              </div>

              <p className="mt-5 text-xs text-neutral-500">
                By Abha Mishra and Nitin Upadhyaya
              </p>
            </div>
          </div>
        </article>

        {/* 02 — Video */}
        <article className="border-t border-[#A5A88A]/40 py-12 md:py-16">
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D98273]">
              02 · Watch and reflect
            </p>

            <h3 className="mt-4 font-serif text-3xl text-[#77775E] md:text-4xl">
              Conversations that matter.
            </h3>

            <p className="mt-4 max-w-2xl leading-8 text-neutral-600">
              Through video conversations, we explore questions
              around relationships, wellbeing, Indian wisdom
              and the world we share.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#A5A88A]/25 bg-white shadow-sm">
            <VideoEmbed
              id={FEATURED_VIDEO.id}
              title={FEATURED_VIDEO.title}
            />

            <div className="p-6 md:p-8">
              <h4 className="font-serif text-xl text-[#77775E] md:text-2xl">
                {FEATURED_VIDEO.title}
              </h4>

              <p className="mt-3 max-w-3xl leading-7 text-neutral-600">
                {FEATURED_VIDEO.description}
              </p>

              <a
                href={`https://www.youtube.com/watch?v=${FEATURED_VIDEO.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex text-sm font-medium text-[#77775E] transition hover:text-[#D98273]"
              >
                Watch on YouTube →
              </a>
            </div>
          </div>

          <div className="mt-6 text-right">
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#77775E] transition hover:text-[#D98273]"
            >
              Visit our YouTube channel →
            </a>
          </div>
        </article>

        {/* 03 — Essays */}
        <article className="border-y border-[#A5A88A]/40 py-12 md:py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D98273]">
            03 · Read and explore
          </p>

          <h3 className="mt-4 font-serif text-3xl text-[#77775E] md:text-4xl">
            Ideas worth spending time with.
          </h3>

          <p className="mt-4 max-w-2xl leading-8 text-neutral-600">
            Essays and reflections on the experiences that shape
            us — our relationships, our inner lives, our traditions
            and the environments in which we live.
          </p>

          <div className="mt-8 rounded-2xl border border-[#A5A88A]/25 bg-[#F4F0E5] p-7 md:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#A5A88A]">
              Latest essay
            </p>

            <h4 className="mt-4 font-serif text-2xl leading-snug text-[#77775E] md:text-3xl">
              {post
                ? post.title
                : "Reflections on relationships and the world we share"}
            </h4>

            {post?.excerpt ? (
              <p className="mt-4 max-w-2xl leading-8 text-neutral-600">
                {post.excerpt}
              </p>
            ) : (
              <p className="mt-4 max-w-2xl leading-8 text-neutral-600">
                Explore our collection of writing on everyday
                human experiences, Indian wisdom and interconnected
                wellbeing.
              </p>
            )}

            <Link
              href={post ? `/blog/${post.slug}` : "/blog"}
              className="mt-7 inline-flex rounded-full border border-[#A5A88A] px-6 py-3 text-sm font-medium text-[#77775E] transition hover:bg-white"
            >
              {post ? "Read the essay" : "Explore all essays"} →
            </Link>
          </div>

          <div className="mt-8">
            <Link
              href="/blog"
              className="text-sm font-medium text-[#77775E] transition hover:text-[#D98273]"
            >
              Visit our journal →
            </Link>
          </div>
        </article>

      </div>
    </section>
  );
}
