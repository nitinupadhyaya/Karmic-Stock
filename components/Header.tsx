
"use client";

import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/blog", label: "Essays" },
  { href: "/counselling", label: "Counselling" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between bg-[#FBF8F0]/95 px-4 py-2 shadow-sm backdrop-blur-md sm:px-6 md:px-8 md:py-3">

        {/* Brand */}
        <Link
          href="/"
          aria-label="The Relationships Lab - Home"
          className="shrink-0 transition-opacity hover:opacity-80"
        >
          <Image
            src="/images/relationships-lab-logo.png"
            alt="The Relationships Lab"
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 145px"
            className="h-auto w-[90px] sm:w-[110px] md:w-[135px] lg:w-[145px]"
          />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-3 text-xs text-neutral-700 sm:gap-5 sm:text-sm md:gap-10 md:text-[15px]">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="whitespace-nowrap transition-colors duration-300 hover:text-emerald-700"
            >
              {l.label}
            </Link>
          ))}
        </nav>

      </div>
    </header>
  );
}
