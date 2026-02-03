"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { browserClient } from "@/lib/supabase/browserClient";
import { Moon, Sun } from "lucide-react";

interface UserProfile {
  email?: string;
  user_metadata?: { full_name?: string };
}

export default function Header() {
  const supabase = browserClient;
  const [user, setUser] = useState<UserProfile | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const loadUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);

      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        (_event, session) => setUser(session?.user ?? null)
      );

      return () => subscription.unsubscribe();
    };

    loadUser();
  }, []);

  const getInitials = (user: UserProfile | null) => {
    if (!user) return "RL";
    const name = user.user_metadata?.full_name || user.email || "";
    const parts = name.split(" ");
    return parts.slice(0, 2).map(p => p[0].toUpperCase()).join("");
  };

  if (!mounted) return null;

  return (
    <header className="sticky top-0 w-full z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group hover:scale-[1.02] transition-transform">
          <Image
            src="/RelationshipsLabLogo.svg"
            alt="The Relationships Lab"
            width={56}
            height={56}
            className="rounded-2xl shadow-xl group-hover:shadow-2xl"
            priority
          />
          <span className="hidden md:block text-xl font-serif bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent font-bold">
            The Relationships Lab
          </span>
        </Link>

        <div className="flex items-center space-x-4">

          {/* Theme Toggle */}
          <button
            aria-label="Toggle Dark Mode"
            onClick={() => document.documentElement.classList.toggle("dark")}
            className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 shadow-sm hover:scale-105 transition"
          >
            <Sun className="h-4 w-4 text-amber-400 hidden dark:block" />
            <Moon className="h-4 w-4 text-slate-700 dark:hidden" />
          </button>
<Link
  href="/cognitive-first-aid"
  className="group relative inline-flex items-center px-7 py-3.5 rounded-2xl
             bg-gradient-to-br from-rose-50 via-rose-100 to-amber-100
             text-slate-800 font-semibold
             shadow-lg
             overflow-hidden transition-all duration-300
             hover:scale-[1.03]"
>
  <span className="relative z-10">Cognitive First Aid</span>
  <span className="absolute inset-0 bg-gradient-to-br from-rose-300 to-amber-300
                   opacity-0 group-hover:opacity-20 transition-opacity" />
</Link>

<Link
  href="/Contact"
  className="group relative inline-flex items-center px-7 py-3.5 rounded-2xl
             bg-gradient-to-br from-amber-50 via-orange-100 to-rose-100
             text-slate-800 font-semibold
             shadow-lg
             overflow-hidden transition-all duration-300
             hover:scale-[1.03]"
>
  <span className="relative z-10">Contact Us</span>
  <span className="absolute inset-0 bg-gradient-to-br from-amber-200 to-orange-400
                   opacity-0 group-hover:opacity-20 transition-opacity" />
</Link>


          {/* Auth Section */}
          {/*
          {!user ? (
            <Link
              href="/auth"
              className="px-6 py-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-xl shadow hover:scale-105 transition"
            >
              Start Free Trial
            </Link>
          ) : (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white flex items-center justify-center font-bold shadow">
                {getInitials(user)}
              </div>
              <Link
                href="/dashboard"
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-xl shadow hover:scale-105 transition"
              >
                Dashboard
              </Link>
              <button
                onClick={async () => {
                  await supabase.auth.signOut();
                  setUser(null);
                }}
                className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl shadow hover:scale-105 transition"
              >
                Logout
              </button>
            </div>
          )}
            */}
        </div>
      </div>
    </header>
  );
}
