
import Link from "next/link";
import RelationshipsStory from "@/components/RelationshipsStory";
import FeaturedSection from "@/components/FeaturedSection";

const WHATSAPP = "https://wa.me/919540964715";
const YOUTUBE = "https://www.youtube.com/@TheRelationshipsLabs";

const pillars = [
  {
    eyebrow: "01 · A space to talk",
    t: "Counselling",
    d: "Sometimes, a little space to talk can make a difference. We offer confidential conversations about relationships, emotional wellbeing and life's difficult moments, with a qualified psychologist.",
    href: "/counselling",
    cta: "Talk to someone",
  },
  {
    eyebrow: "02 · A space to reflect",
    t: "Conversations",
    d: "Through essays, podcasts and books, we explore everyday human experiences, questions about relationships, and insights from Indian wisdom. Sometimes, a different perspective is all we need.",
    href: "/blog",
    cta: "Explore our writings",
  },
  {
    eyebrow: "03 · A space to make a difference",
    t: "Advocacy",
    d: "The world around us shapes how we live and feel. Through videos, community conversations and collective action, we explore the things that affect our shared wellbeing — from the air we breathe to the cities we call home.",
    href: YOUTUBE,
    cta: "Watch and get involved",
  },
];

export default function Home() {
  return (
    <main className="bg-[#FBF8F0] pt-32 text-neutral-800">

      
      
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-8 pb-20 pt-16 md:pb-28 md:pt-20">

        {/* Animated Brand Name */}
        <div className="mb-14 md:mb-20">
          <p className="animate-brand-fade text-xs tracking-[0.3em] text-[#77775E]">
            सांस · संबंध · संकल्प
          </p>

          <h1 className="mt-5 font-serif font-normal leading-[1.05]">
            <span className="animate-brand-word block text-3xl tracking-[0.16em] text-[#77775E] sm:text-4xl md:text-5xl">
              THE
            </span>

            <span className="animate-brand-word-delay block mt-2 text-4xl tracking-[-0.035em] text-[#77775E] sm:text-5xl md:text-7xl lg:text-8xl">
              RELATIONSHIPS
            </span>

            <span className="animate-brand-lab block mt-1 text-4xl tracking-[0.02em] text-[#D98273] sm:text-5xl md:text-7xl lg:text-8xl">
              LAB<span className="text-[#A5A88A]">.</span>
            </span>
          </h1>

          {/* Animated underline */}
          <div className="mt-7 h-px w-20 origin-left animate-brand-line bg-[#D98273]" />
        </div>

        {/* Main Message */}
        <div className="max-w-3xl">
          <h2 className="font-serif text-4xl leading-tight text-neutral-900 md:text-6xl">
            Breathe. Relate. Act.
          </h2>

          <p className="mt-7 max-w-2xl text-lg leading-9 text-neutral-600 md:text-xl">
            The way we relate to ourselves, to one another, and to the
            world around us shapes the lives we live.
            <br className="hidden md:block" />
            {" "}We create spaces for understanding, reflection and
            meaningful change.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/counselling"
              className="rounded-full bg-emerald-700 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              Talk to someone
            </Link>

            <a
              href="#latest"
              className="rounded-full border border-emerald-600 px-7 py-3.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50"
            >
              Explore our work
            </a>
          </div>
        </div>
      </section>


      {/* What we do */}
      <section className="mx-auto max-w-5xl px-8 pb-20">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm tracking-wide text-emerald-700">
            WHAT WE DO
          </p>

          <h2 className="mt-4 font-serif text-3xl leading-snug text-neutral-900 md:text-4xl">
            Different ways of understanding ourselves and the world.
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.t}
              className="border-t border-emerald-600 pt-6"
            >
              <p className="text-xs tracking-wide text-emerald-700">
                {p.eyebrow}
              </p>

              <h3 className="mt-4 font-serif text-2xl text-neutral-900">
                {p.t}
              </h3>

              <p className="mt-4 leading-8 text-neutral-600">
                {p.d}
              </p>

              <Link
                href={p.href}
                className="mt-6 inline-block text-sm font-medium text-emerald-700 hover:underline"
              >
                {p.cta} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured work */}
      <section id="latest">
        <FeaturedSection />
      </section>

      {/* Relationships story */}
      <RelationshipsStory />

      {/* Our philosophy: interconnected wellbeing */}
      <section className="mx-auto max-w-5xl px-8 py-20 md:py-24">
        <div className="max-w-3xl">
          <p className="text-sm tracking-wide text-emerald-700">
            A THOUGHT THAT GUIDES US
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-snug text-neutral-900 md:text-5xl">
            Wellbeing doesn't happen in isolation.
          </h2>

          <p className="mt-8 text-lg leading-9 text-neutral-600">
            We often think of wellbeing as something that exists
            entirely within us. But our surroundings matter, too.
            The air we breathe, the spaces we inhabit, the
            communities we belong to and the relationships we
            nurture all shape our everyday experience.
          </p>

          <p className="mt-5 leading-8 text-neutral-600">
            Research has increasingly explored the links between
            long-term exposure to air pollution and mental health
            challenges, including depression and anxiety. These
            findings do not mean that pollution explains an
            individual's suffering, or that environmental exposure
            alone determines mental health. They remind us of
            something important: our wellbeing is connected to
            the world around us.
          </p>

          <p className="mt-5 leading-8 text-neutral-600">
            Caring for ourselves and caring for our shared
            environment may be more closely connected than
            we think.
          </p>

          <div className="mt-8 border-l-2 border-emerald-600 pl-5">
            <p className="text-sm font-medium text-neutral-700">
              A little research behind this idea
            </p>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              <a
                className="text-emerald-700 underline underline-offset-4"
                href="https://pubmed.ncbi.nlm.nih.gov/36280190/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Systematic review
              </a>

              <a
                className="text-emerald-700 underline underline-offset-4"
                href="https://www.ucl.ac.uk/news/2019/dec/depression-and-suicide-risk-linked-air-pollution"
                target="_blank"
                rel="noopener noreferrer"
              >
                UCL research summary
              </a>
            </div>
          </div>
        </div>

        {/* Gentle disclaimer */}
        <div className="mt-16 max-w-3xl rounded-2xl bg-[#F2F6F1] px-6 py-6">
          <p className="text-sm leading-7 text-neutral-600">
            <span className="font-medium text-neutral-800">
              A gentle note:
            </span>{" "}
            Our articles, videos and community initiatives are
            intended for learning, reflection and awareness.
            They are not a substitute for professional mental
            health care or diagnosis. If you are going through
            a difficult time, reaching out to a qualified
            professional or someone you trust can be a good
            first step.
          </p>
        </div>
      </section>

      {/* Join the conversation */}
      <section
        id="join"
        className="mx-auto max-w-5xl px-8 pb-24 pt-8"
      >
        <div className="rounded-3xl bg-[#F2F6F1] px-7 py-14 text-center md:px-16 md:py-20">
          <p className="text-sm tracking-wide text-emerald-700">
            LET'S CONNECT
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-3xl leading-snug text-neutral-900 md:text-4xl">
            There is always room for a conversation.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-neutral-600">
            Perhaps you have something on your mind. Perhaps
            you'd like to organise a conversation in your
            community, school or workplace. Or perhaps you
            simply want to say hello.
          </p>

          <p className="mt-3 text-neutral-600">
            We'd be happy to hear from you.
          </p>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-emerald-700 px-8 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            Let's talk
          </a>
        </div>
      </section>

    </main>
  );
}
