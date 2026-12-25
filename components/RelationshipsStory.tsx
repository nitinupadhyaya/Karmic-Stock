"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Step = {
  key: string;
  title: string;
  body: string;
  cta?: { href: string; label: string; solid?: boolean };
};

// Edit hrefs here to match your routes.
const steps: Step[] = [
  {
    key: "ground",
    title: "Begin with a clean, quiet space",
    body: "In Dharmic thought, clean surroundings are the first discipline. They let the mind settle and focus. This is the ground that everything else rests on.",
  },
  {
    key: "self",
    title: "With ourselves",
    body: "Our thoughts, our body, our sense of worth. This is where counselling begins.",
    cta: { href: "/counselling", label: "Talk to a counsellor", solid: true },
  },
  {
    key: "others",
    title: "With others",
    body: "Family, friends, the society around us. Many of our hardest moments live here, and so do many of our best.",
    cta: { href: "/blog", label: "Read our essays" },
  },
  {
    key: "environment",
    title: "With our surroundings",
    body: "The air we breathe and the streets we walk shape how we feel. Our advocacy videos look at how place and mind affect each other.",
    cta: { href: "https://www.youtube.com/@TheRelationshipsLabs", label: "Watch the videos" },
  },
  {
    key: "act",
    title: "Each one feeds back",
    body: "Change one relationship and the others shift. So you can begin anywhere. Take one small step.",
    cta: { href: "/#join", label: "Walk with us" },
  },
];

const nodes = [
  { i: 1, x: 340, y: 80, tx: 340, ty: 36, anchor: "middle", t: "Self", s: "Mind and body" },
  { i: 2, x: 521.9, y: 395, tx: 562, ty: 391, anchor: "start", t: "Others", s: "Family, society" },
  { i: 3, x: 158.1, y: 395, tx: 118, ty: 391, anchor: "end", t: "Environment", s: "Air and places" },
] as const;

const dots = Array.from({ length: 48 }, (_, i) => {
  const a = (i / 48) * Math.PI * 2;
  return [
    Number((340 + 226 * Math.cos(a)).toFixed(2)),
    Number((290 + 226 * Math.sin(a)).toFixed(2)),
  ] as const;
});

const css = `
.rs-ground{fill:url(#rs-gg);stroke:#BFE0CE;stroke-width:1.2;transition:stroke .5s,stroke-width .5s}
.rs-ground.rs-on{stroke:#1E8A67;stroke-width:2.4}
.rs-dot{fill:#9CCDB6}
.rs-up{fill:url(#rs-gu);stroke:#1E8A67;stroke-width:1.6;stroke-linejoin:round}
.rs-down{fill:url(#rs-gd);stroke:#E08E4D;stroke-width:1.6;stroke-linejoin:round;mix-blend-mode:multiply;transition:stroke-width .4s}
.rs-on .rs-down{stroke-width:2.8}
.rs-hex{fill:none;stroke:#1E8A67;stroke-width:.9;opacity:.55}
.rs-halo{fill:none;stroke:#1E8A67;stroke-width:1.5;opacity:0;transition:opacity .4s}
.rs-on .rs-halo{opacity:.9}
.rs-ring{fill:#fff;stroke:#1E8A67;stroke-width:2.5}
.rs-core{fill:#1E8A67}
.rs-title{font:600 28px ui-serif,Georgia,Cambria,serif;fill:#17332A}
.rs-sub{font:400 16px system-ui,-apple-system,"Segoe UI",sans-serif;fill:#4F6A5F}
.rs-note{font:italic 17px ui-serif,Georgia,serif;fill:#5D7168}
.rs-node,.rs-act{cursor:pointer;outline:none}
.rs-node:focus-visible .rs-halo{opacity:1}
.rs-node:hover .rs-title,.rs-act:hover .rs-title{fill:#1E8A67}
.rs-fade{transition:opacity .5s}
.rs-dim{opacity:.35}.rs-dimmer{opacity:.55}
.rs-sc{transform-box:fill-box;transform-origin:center}
.rs-a1,.rs-a2,.rs-a3,.rs-a4{opacity:0}
@keyframes rs-fadein{from{opacity:0}to{opacity:1}}
@keyframes rs-pop{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes rs-breathe{0%,100%{opacity:.55}50%{opacity:1}}
.rs-play .rs-a1{animation:rs-fadein .9s ease both}
.rs-play .rs-a2{animation:rs-pop .9s ease .6s both}
.rs-play .rs-a3{animation:rs-fadein .8s ease 1.4s both}
.rs-play .rs-a4{animation:rs-pop 1s ease 2s both,rs-breathe 3s ease-in-out 3.2s infinite}
@media (prefers-reduced-motion:reduce){.rs-a1,.rs-a2,.rs-a3,.rs-a4{opacity:1;animation:none!important}.rs-fade{transition:none}}
`;

export default function RelationshipsStory() {
  const [active, setActive] = useState(-1);
  const [played, setPlayed] = useState(false);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlayed(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stepRefs.current[i]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };
  const onKey = (i: number) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go(i);
    }
  };
  const dim = (i: number) => (active >= 0 && active !== i ? "rs-dim" : "");
  const on = (i: number) => (active === i ? "rs-on" : "");

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <style>{css}</style>

      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-serif text-3xl text-neutral-900 md:text-4xl">
          Why air and mind, together?
        </h2>
        <p className="mt-4 leading-8 text-neutral-600">
          Because we live in four relationships at once: with ourselves, with
          others, with our surroundings, and with what we hold sacred. Each one
          feeds back on the others.
        </p>
      </div>

      <div className="mt-10 md:grid md:grid-cols-2 md:gap-12">
        {/* Sticky drawing */}
        <div
          ref={stageRef}
          className="sticky top-20 z-10 -mx-6 bg-[#FBFDFC]/95 px-6 pb-2 md:top-28 md:mx-0 md:flex md:h-[70vh] md:items-center md:self-start md:bg-transparent md:px-0"
        >
          <svg
            viewBox="-70 0 820 580"
            role="img"
            aria-labelledby="rs-t rs-d"
            className={`mx-auto h-[42vh] w-full md:h-full ${played ? "rs-play" : ""}`}
          >
            <title id="rs-t">How we relate</title>
            <desc id="rs-d">
              A circle, the divine, is the ground. An upward triangle has three
              vertices: self, others and environment. A downward triangle in the
              centre stands for action.
            </desc>
            <defs>
              <radialGradient id="rs-gg" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E2F3EA" />
              </radialGradient>
              <linearGradient id="rs-gu" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#BFE6D0" />
                <stop offset="100%" stopColor="#E9F7EF" />
              </linearGradient>
              <linearGradient id="rs-gd" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#FFE2C4" />
                <stop offset="100%" stopColor="#FFF6EC" />
              </linearGradient>
            </defs>

            {/* Ground: the divine */}
            <g className="rs-a1">
              <circle className={`rs-ground ${on(0)}`} cx="340" cy="290" r="210" />
              {dots.map(([x, y], i) => (
                <circle key={i} className="rs-dot" cx={x} cy={y} r="1.8" />
              ))}
            </g>

            {/* Upward triangle: three relationships */}
            <g className={`rs-fade ${active === 0 || active === 4 ? "rs-dimmer" : ""}`}>
              <polygon className="rs-up rs-a2 rs-sc" points="340,80 521.9,395 158.1,395" />
            </g>

            {/* Downward triangle: action */}
            <g
              className={`rs-fade rs-act ${dim(4)} ${on(4)}`}
              role="button"
              tabIndex={0}
              aria-label="Act: take one step"
              onClick={() => go(4)}
              onKeyDown={onKey(4)}
            >
              <g className="rs-a4 rs-sc">
                <polygon className="rs-down" points="340,500 521.9,185 158.1,185" />
                <polygon
                  className="rs-hex"
                  points="400.6,185 461.2,290 400.6,395 279.4,395 218.8,290 279.4,185"
                />
                <text className="rs-title" x="340" y="288" textAnchor="middle">
                  Act
                </text>
                <text className="rs-sub" x="340" y="314" textAnchor="middle">
                  Take one step
                </text>
              </g>
            </g>

            {/* Vertices */}
            <g className="rs-a3">
              {nodes.map((n) => (
                <g
                  key={n.i}
                  className={`rs-node rs-fade ${dim(n.i)} ${on(n.i)}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${n.t}: ${n.s}`}
                  onClick={() => go(n.i)}
                  onKeyDown={onKey(n.i)}
                >
                  <circle cx={n.x} cy={n.y} r="34" fill="transparent" />
                  <circle className="rs-halo" cx={n.x} cy={n.y} r="20" />
                  <circle className="rs-ring" cx={n.x} cy={n.y} r="10" />
                  <circle className="rs-core" cx={n.x} cy={n.y} r="4" />
                  <text className="rs-title" x={n.tx} y={n.ty} textAnchor={n.anchor}>
                    {n.t}
                  </text>
                  <text className="rs-sub" x={n.tx} y={n.ty + 20} textAnchor={n.anchor}>
                    {n.s}
                  </text>
                </g>
              ))}
            </g>

            <text className="rs-note rs-a1" x="340" y="556" textAnchor="middle">
              The divine: the ground beneath all of it
            </text>
          </svg>
        </div>

        {/* Steps */}
        <div>
          {steps.map((s, i) => (
            <div
              key={s.key}
              data-i={i}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              className={`flex min-h-[55vh] items-center transition-opacity duration-500 md:min-h-[75vh] ${
                active === i || active === -1 ? "opacity-100" : "opacity-40"
              }`}
            >
              <div className="max-w-md">
                <h3 className="font-serif text-2xl text-neutral-900 md:text-3xl">{s.title}</h3>
                <p className="mt-4 leading-8 text-neutral-600">{s.body}</p>
                {s.cta && (
                  <Link
                    href={s.cta.href}
                    className={
                      s.cta.solid
                        ? "mt-6 inline-block rounded-full bg-emerald-700 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-800"
                        : "mt-6 inline-block rounded-full border border-emerald-600 px-6 py-3 text-sm font-medium text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                    }
                  >
                    {s.cta.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}