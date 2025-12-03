'use client';

import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { Inter, Playfair_Display } from "next/font/google";
import {
  Youtube, Linkedin, Facebook, Moon, Sun,
} from "lucide-react";
import { useState, useEffect } from "react";
import { createClient } from '@supabase/supabase-js';
import { ThemeProvider } from "next-themes";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-serif", 
  display: "swap",
});

interface UserProfile {
  email?: string;
  user_metadata?: { full_name?: string };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [mounted, setMounted] = useState(false);
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    setMounted(true);
    const initUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      
      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          setUser(session?.user ?? null);
        }
      );
      
      return () => subscription.unsubscribe();
    };
    initUser();
  }, []);

  const getInitials = (user: UserProfile | null): string => {
    if (!user) return "RL";
    const name = user.user_metadata?.full_name || user.email || "";
    const words = name.trim().split(/\s+/);
    return words.slice(0, 2).map(w => w.charAt(0).toUpperCase()).join("") || "RL";
  };

  const getDisplayName = (user: UserProfile | null): string => {
    if (!user?.user_metadata?.full_name && !user?.email) return "User";
    return user.user_metadata?.full_name || 
           (user.email?.split('@')[0] || 'User')
             .replace(/[^a-zA-Z]/g, ' ')
             .split(' ')
             .map(w => w.charAt(0).toUpperCase() + w.slice(1))
             .join(' ');
  };

  if (!mounted) return null;

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-gradient-to-br from-amber-50 via-white to-rose-50/50 dark:from-slate-900 dark:to-slate-800 min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          
          {/* Header */}
          <header className="sticky top-0 w-full z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-3 group hover:scale-[1.02] transition-transform duration-300">
                <Image
                src="/RelationshipsLabLogo.svg"
                alt="The Relationships Lab"
                width={56}  // 🟢 LARGER + CLEARER
                height={56}
                className="rounded-2xl shadow-xl group-hover:shadow-2xl"  // 🟢 Better shadows
                priority
                />

                <span className="text-xl font-serif bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent font-bold tracking-tight hidden md:block">
                  Relationships Lab
                </span>
              </Link>

              {/* Right: Theme + Auth */}
              <div className="flex items-center space-x-3 lg:space-x-4">
                
                {/* Theme Toggle */}
                <button
                  className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 backdrop-blur-sm shadow-sm border border-slate-100/50 dark:border-slate-800/50 hover:shadow-md hover:scale-[1.05] transition-all duration-300"
                  onClick={() => document.documentElement.classList.toggle('dark')}
                  aria-label="Toggle Dark Mode"
                >
                  <Sun className="h-4 w-4 text-amber-400 hidden dark:block" />
                  <Moon className="h-4 w-4 text-slate-700 dark:hidden" />
                </button>

                {/* Auth */}
                {user ? (
                  <div className="flex items-center space-x-3">
                    <div className="w-11 h-11 bg-gradient-to-r from-amber-500 via-orange-400 to-rose-500 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.05] transition-all duration-300">
                      {getInitials(user)}
                    </div>
                    <div className="hidden md:block text-right">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-tight">
                        {getDisplayName(user)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Dashboard</p>
                    </div>
                    <Link
                      href="/dashboard"
                      className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white text-sm font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={async () => {
                        await supabase.auth.signOut();
                        setUser(null);
                      }}
                      className="px-4 py-2.5 bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-200/50 dark:border-slate-700/50 hover:scale-[1.02]"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth"
                    className="px-8 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-white font-semibold text-lg rounded-3xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-400 font-serif"
                  >
                    Start Free Trial
                  </Link>
                )}
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="pt-[80px] pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
              {children}
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
                <div className="space-y-6">
                  <h2 className="text-3xl lg:text-4xl font-serif bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 bg-clip-text text-transparent font-bold tracking-tight">
                    The Relationships Lab
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                    Science and Indian Knowledge Systems backed relationship recovery. Track urges, build habits, heal heartbreak.
                  </p>
                  <p className="text-base font-medium text-slate-700 dark:text-slate-300">
                    📱 WhatsApp: <a href="https://wa.me/919540964715" className="hover:text-amber-500 font-bold transition-colors">+91 95409 64715</a>
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 text-sm lg:text-base">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-lg font-serif">Discover</h3>
                    <div className="space-y-2">
                      <Link href="/about" className="block hover:text-amber-500 transition-colors font-medium">About</Link>
                      <Link href="/programs" className="block hover:text-amber-500 transition-colors font-medium">Programs</Link>
                      <Link href="/blog" className="block hover:text-amber-500 transition-colors font-medium">Blogs</Link>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-lg font-serif">Connect</h3>
                    <div className="space-y-2">
                      <Link href="/privacy" className="block hover:text-amber-500 transition-colors font-medium">Privacy</Link>
                      <Link href="/terms" className="block hover:text-amber-500 transition-colors font-medium">Terms</Link>
                      <Link href="https://wa.me/919540964715" className="block hover:text-amber-500 transition-colors font-medium">Contact</Link>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-slate-200/50 dark:border-slate-700/50 mt-16 pt-12 text-center">
                <div className="flex justify-center space-x-8 mb-8">
                  <Link href="https://www.youtube.com/@TheRelationshipsLabs" className="group p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-amber-100 hover:dark:bg-amber-900/30 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-110" target="_blank" rel="noopener noreferrer">
                    <Youtube className="w-7 h-7 text-slate-600 dark:text-slate-300 group-hover:text-amber-500" />
                  </Link>
                  <Link href="https://www.linkedin.com/company/therelationshipslab/" className="group p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-amber-100 hover:dark:bg-amber-900/30 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-110" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-7 h-7 text-slate-600 dark:text-slate-300 group-hover:text-amber-500" />
                  </Link>
                  <Link href="https://www.facebook.com/TheRelationshipsLab" className="group p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 hover:bg-amber-100 hover:dark:bg-amber-900/30 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-110" target="_blank" rel="noopener noreferrer">
                    <Facebook className="w-7 h-7 text-slate-600 dark:text-slate-300 group-hover:text-amber-500" />
                  </Link>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  © {new Date().getFullYear()} The Relationships Lab. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}

