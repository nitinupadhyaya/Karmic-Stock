import Link from "next/link";
import Image from "next/image";
import { Youtube, Facebook, Instagram, MessageCircle } from "lucide-react";

const links = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Essays" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/Contact", label: "Contact" },
];

const socials = [
  { href: "https://www.youtube.com/@TheRelationshipsLabs", Icon: Youtube, label: "YouTube" },
  { href: "https://www.instagram.com/therelationshipslab/", Icon: Instagram, label: "Instagram" },
  { href: "https://www.facebook.com/TheRelationshipsLab", Icon: Facebook, label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-emerald-100 bg-[#F3FAF6]">
      <div className="mx-auto max-w-4xl px-8 py-20">
        {/* Brand */}
        <div className="text-center">
          <h3 className="font-serif text-2xl text-neutral-900">
            The Relationships Lab
          </h3>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-neutral-600">
            Understanding human relationships and the places we live
            through reflection, science and timeless wisdom.
          </p>
          <p className="mt-3 text-sm text-emerald-700">
            Breathe. Relate. Act. · सांस · संबंध · संकल्प
          </p>
        </div>

        {/* Links */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-neutral-600">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition hover:text-emerald-700"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* WhatsApp */}
        <div className="mt-10 flex items-center justify-center gap-3 text-neutral-600">
          <MessageCircle className="h-5 w-5 text-emerald-500" />
          <span className="text-sm">WhatsApp</span>
          <a
            href="https://wa.me/919540964715"
            className="font-medium hover:text-emerald-700"
          >
            +91 95409 64715
          </a>
        </div>

        {/* Social */}
        <div className="mt-10 flex justify-center gap-8">
          {socials.map(({ href, Icon, label }) => (
            <Link key={href} href={href} target="_blank" aria-label={label}>
              <Icon className="h-5 w-5 text-neutral-500 transition hover:text-emerald-700" />
            </Link>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-3">
            <Image src="/India.png" alt="Made in India" width={26} height={26} />
            <p className="text-sm text-neutral-600">
              Built with gratitude for those who came before us,
              whose wisdom continues to guide ours.
            </p>
          </div>
          <p className="mt-8 text-sm text-neutral-400">
            © {new Date().getFullYear()} The Relationships Lab
          </p>
        </div>
      </div>
    </footer>
  );
}