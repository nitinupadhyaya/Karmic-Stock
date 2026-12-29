
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Brain,
  Sprout,
  BookOpen,
  Linkedin,
  ArrowDown,
  ArrowUpRight,
  Users,
} from 'lucide-react';

const people = [
  {
    name: 'Gurleen Khokhar',
    role: 'Counsellor · Emotional Educator · Spiritual Healing Practitioner',
    image: '/Gurleen.jpeg',
    linkedin: 'https://www.linkedin.com/in/gurlleen-khhokhr-77499618/',
    paragraphs: [
      'Gurleen brings the human heart of The Relationships Lab to life. Her work centres on one-to-one counselling, spiritual guidance and creating emotionally safe spaces where people can speak openly and explore what they are going through.',
      'Her approach has been shaped not only by her work as a counsellor and educator, but also by personal experiences of caregiving and supporting a close family member through deep emotional and psychological challenges. These experiences strengthened her belief in the importance of presence, patience and compassionate strength.',
      'She is also a widely appreciated talk-show host, known for holding honest, humane conversations about emotional pain, relationships and healing. At the Lab, she brings warmth, attentive listening and a steady presence to the process of inner work.',
    ],
  },
  {
    name: 'Dr. Nitin Upadhyaya',
    role: 'Physicist · Educator',
    image: '/Nitin.jpeg',
    linkedin: 'https://www.linkedin.com/in/nitin-upadhyay-565797112/',
    paragraphs: [
      'Nitin Upadhyaya (Ph.D., Leiden University; B.Tech., IIT Delhi) is a physicist, educator, and Co-Founder of The Relationships Lab',
      'Having experienced his own share of lifes ups and downs, Nitin has come to believe that many of lifes challenges, whether in relationships, emotional well-being, or personal growth, can become opportunities for deeper understanding and transformation.',
      'His journey has inspired him to explore how the insights of modern psychology can be meaningfully brought together with the timeless wisdom of Indian scriptures to help people navigate lifes complexities.',
      'With over a decade of international research and teaching experience, he brings a spirit of curiosity and a scientific outlook to this exploration. Through his work at The Relationships Lab and his writing, he hopes to make these ancient and modern insights accessible, practical, and relevant to everyday life, helping people find greater clarity, build healthier relationships, and discover more fulfilling ways of living.',
    ],
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FBF8F0] text-neutral-800">

      {/* Opening */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-28 md:pt-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <p className="mb-7 text-xs font-medium uppercase tracking-[0.28em] text-[#A5A88A]">
            A little about us
          </p>

          <h1 className="font-serif text-4xl font-normal leading-[1.15] tracking-tight text-[#77775E] md:text-6xl lg:text-7xl">
            We are here to explore
            <span className="text-[#D98273]"> what it means to relate.</span>
          </h1>

          <div className="mt-9 h-px w-24 bg-[#D98273]" />

          <p className="mt-9 max-w-2xl text-lg leading-9 text-neutral-600 md:text-xl">
            To ourselves. To one another. To the world we share.
            These relationships shape so much of our experience, yet we
            rarely pause to understand them. The Relationships Lab grew
            from a simple thought: perhaps learning to live well begins
            with learning to relate well.
          </p>

          <a
            href="#our-thinking"
            className="mt-10 inline-flex items-center gap-2 text-sm text-[#77775E] transition hover:text-[#D98273]"
          >
            Discover what we mean
            <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>
      </section>

      {/* The central idea */}
      <section id="our-thinking" className="border-y border-[#A5A88A]/25 bg-[#F4F0E5]">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28 lg:px-8">

          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[#A5A88A]">
              The thought behind the Lab
            </p>

            <h2 className="font-serif text-3xl font-normal leading-tight text-[#77775E] md:text-5xl">
              We learn how to succeed.
              But do we learn how to be?
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-neutral-600">
            <p>
              We spend years learning mathematics, science, languages and
              professional skills. We learn how to build careers, manage
              money and meet responsibilities.
            </p>

            <p>
              But where do we learn what to do with heartbreak? How to
              understand our emotions? How to listen when someone we love
              is hurting? How to recognise the patterns that shape our
              relationships?
            </p>

            <p>
              These are not small questions. They influence our homes,
              our friendships, our workplaces and the way we move through
              the world.
            </p>

            <p className="font-serif text-xl leading-8 text-[#D98273]">
              We believe emotional understanding deserves a place in
              everyday learning.
            </p>
          </div>

        </div>
      </section>

      {/* What we bring together */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#A5A88A]">
            Our way of looking at things
          </p>

          <h2 className="font-serif text-3xl font-normal text-[#77775E] md:text-5xl">
            Different perspectives.
            <span className="text-[#D98273]"> A shared exploration.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-neutral-600">
            Human experience is complex. We find that it becomes easier
            to understand when we allow different ways of knowing to
            speak to one another.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-[#A5A88A]/35 bg-white/60 p-8"
          >
            <Brain className="mb-7 h-8 w-8 text-[#A5A88A]" />

            <h3 className="mb-4 font-serif text-2xl text-[#77775E]">
              Psychology
            </h3>

            <p className="text-sm leading-7 text-neutral-600">
              Understanding emotions, thought patterns and behaviour.
              Exploring how our experiences shape the way we see
              ourselves and relate to others.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-[#D98273]/30 bg-[#D98273]/[0.06] p-8"
          >
            <BookOpen className="mb-7 h-8 w-8 text-[#D98273]" />

            <h3 className="mb-4 font-serif text-2xl text-[#77775E]">
              Indian wisdom
            </h3>

            <p className="text-sm leading-7 text-neutral-600">
              Returning to questions explored in classical Indian
              traditions — questions about the mind, identity,
              awareness, action and the nature of human life.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-[#A5A88A]/35 bg-[#A5A88A]/[0.10] p-8"
          >
            <Sprout className="mb-7 h-8 w-8 text-[#A5A88A]" />

            <h3 className="mb-4 font-serif text-2xl text-[#77775E]">
              Reflection and practice
            </h3>

            <p className="text-sm leading-7 text-neutral-600">
              Making space to pause, notice and reflect. Turning
              understanding into small, meaningful steps in
              everyday life.
            </p>
          </motion.div>

        </div>
      </section>

      {/* A broader understanding of relationships */}
      <section className="bg-[#77775E] text-[#FBF8F0]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">

            <div>
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[#D7D7BC]">
                The bigger picture
              </p>

              <h2 className="font-serif text-3xl font-normal leading-tight md:text-5xl">
                Our relationships do not end with people.
              </h2>
            </div>

            <div className="space-y-6 text-base leading-8 text-white/75">
              <p>
                The way we relate to the world around us matters too.
                The air we breathe, the spaces we inhabit and the
                communities we belong to are part of our shared
                experience.
              </p>

              <p>
                Our individual wellbeing is connected to the wellbeing
                of the environments and communities around us. This is
                why our understanding of relationships extends beyond
                the personal.
              </p>

              <p className="font-serif text-xl leading-8 text-[#F0B4A8]">
                To relate is also to recognise our place in something
                larger than ourselves.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* The people */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28 lg:px-8">

        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#A5A88A]">
            The people behind the idea
          </p>

          <h2 className="font-serif text-3xl font-normal text-[#77775E] md:text-5xl">
            Two journeys. One shared purpose.
          </h2>

          <p className="mt-6 text-base leading-8 text-neutral-600">
            The Relationships Lab came together through two different
            journeys — one shaped by psychology and spiritual practice,
            the other by science, education and systems thinking.
            What brought them together was a shared interest in
            understanding people and making that understanding useful.
          </p>
        </div>

        <div className="space-y-8">
          {people.map((person, index) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid overflow-hidden rounded-3xl border ${
                index === 0
                  ? 'border-[#D98273]/30 bg-[#D98273]/[0.045]'
                  : 'border-[#A5A88A]/35 bg-[#A5A88A]/[0.07]'
              } md:grid-cols-[260px_1fr]`}
            >

              <div className="relative min-h-[280px] bg-[#F4F0E5] md:min-h-full">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 260px"
                  className="object-cover"
                />
              </div>

              <div className="p-7 md:p-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-[#77775E] md:text-3xl">
                      {person.name}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-neutral-500">
                      {person.role}
                    </p>
                  </div>

                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${person.name}'s LinkedIn profile`}
                    className="inline-flex shrink-0 items-center gap-2 text-xs text-[#77775E] transition hover:text-[#D98273]"
                  >
                    <Linkedin className="h-4 w-4" />
                    Professional background
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                <div className="mt-7 space-y-5 text-sm leading-7 text-neutral-600">
                  {person.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

            </motion.article>
          ))}
        </div>
      </section>

      {/* Our journey */}
      <section className="border-y border-[#A5A88A]/25 bg-[#F4F0E5]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 lg:px-8">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#A5A88A]">
              How it has grown
            </p>

            <h2 className="font-serif text-3xl font-normal text-[#77775E] md:text-5xl">
              An idea becoming a practice.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-4">

            {[
              {
                icon: Heart,
                title: 'A conversation',
                text: 'A long conversation about psychology, science and inner life became the first seed of collaboration.',
              },
              {
                icon: Users,
                title: 'A shared space',
                text: 'We built platforms centred on listening, presence and the experience of being heard.',
              },
              {
                icon: Brain,
                title: 'A deeper question',
                text: 'We recognised the need for emotional education that reaches beyond crisis and diagnosis.',
              },
              {
                icon: Sprout,
                title: 'A growing vision',
                text: 'Today, we bring psychology, Indian wisdom and technology together in a structured learning space.',
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="relative">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#A5A88A]/40 bg-white/70">
                    <Icon className="h-5 w-5 text-[#77775E]" />
                  </div>

                  <p className="mb-3 font-serif text-xl text-[#77775E]">
                    {item.title}
                  </p>

                  <p className="text-sm leading-7 text-neutral-600">
                    {item.text}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">

        <Heart className="mx-auto mb-7 h-8 w-8 text-[#D98273]" />

        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[#A5A88A]">
          A continuing exploration
        </p>

        <h2 className="font-serif text-3xl font-normal leading-tight text-[#77775E] md:text-5xl">
          Perhaps a better world begins with better relationships.
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600">
          We are still learning, questioning and building. If these
          questions resonate with you, we invite you to explore the
          conversations, reflections and work taking shape at
          The Relationships Lab.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/blog"
            className="rounded-full bg-[#77775E] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-[#65664F]"
          >
            Explore our essays
          </Link>

          <Link
            href="/counselling"
            className="rounded-full border border-[#77775E]/40 px-8 py-3.5 text-sm font-medium text-[#77775E] transition hover:border-[#D98273] hover:bg-[#D98273]/10"
          >
            Start a conversation
          </Link>
        </div>

      </section>

    </main>
  );
}
