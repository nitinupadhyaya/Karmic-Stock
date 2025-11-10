"use client";

import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import { Youtube, Linkedin, Facebook, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import "next-pwa/register";
import { ThemeProvider, useTheme } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<{ email?: string; user_metadata?: { full_name?: string } } | null>(null);

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    }
    getUser();

    const { data: subscriptionData } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscriptionData.subscription.unsubscribe();
    };
  }, []);

  function getInitials() {
    if (!user) return "";
    const name = user.user_metadata?.full_name || user.email || "";
    return name
      .split(" ")
      .map((part) => part[0].toUpperCase())
      .join("")
      .slice(0, 2);
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 transition-colors duration-500`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="w-full px-6 py-4 bg-white dark:bg-gray-900 shadow-sm transition-colors duration-500">
              <div className="max-w-6xl mx-auto flex items-center justify-between">
                <Link href="/">
                  <Image
                    src="/Heart.png"
                    alt="The Relationships Lab"
                    width={150}
                    height={150}
                    className="rounded-2xl"
                  />
                </Link>

                <div className="flex items-center space-x-4">
                  <ThemeToggle />

                  {user ? (
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold select-none">
                        {getInitials()}
                      </div>
                      <div className="text-gray-700 dark:text-gray-200 font-semibold">{user.email}</div>
                      <button
                        onClick={async () => {
                          await supabase.auth.signOut();
                          router.push("/");
                        }}
                        className="ml-4 px-3 py-1 rounded bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <Link
                      href="/auth"
                      className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700"
                    >
                      Login
                    </Link>
                  )}
                </div>
              </div>
            </header>

            {/* Main */}
            <main className="flex-1 flex justify-center items-start px-4 py-8 transition-colors duration-500">
              <div className="w-full max-w-6xl">{children}</div>
            </main>

            {/* Footer */}
            <footer className="w-full bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 transition-colors duration-500">
              <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-xl font-bold text-accent mb-2 text-gray-600 dark:text-gray-300">
                    The Relationships Lab
                  </h2>
                  <p className="text-sm mb-4 text-gray-600 dark:text-gray-400">
                    Building stronger emotional bonds, one nudge at a time.
                  </p>
                  <p className="text-sm mb-4 text-gray-600 dark:text-gray-400">
                    WhatsApp Us: +919540964715
                  </p>
                  <div className="flex space-x-4">
                    <a
                      href="https://www.youtube.com/@TheRelationshipsLabs"
                      target="_blank"
                      className="text-gray-600 dark:text-gray-400 hover:text-accent"
                    >
                      <Youtube className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/therelationshipslab/"
                      target="_blank"
                      className="text-gray-600 dark:text-gray-400 hover:text-accent"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.facebook.com/TheRelationshipsLab"
                      target="_blank"
                      className="text-gray-600 dark:text-gray-400 hover:text-accent"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2 text-gray-600 dark:text-gray-400">
                    <a href="/about" className="hover:text-accent block">
                      About Us
                    </a>
                    <a href="/careers" className="hover:text-accent block">
                      Careers
                    </a>
                    <a href="/privacy" className="hover:text-accent block">
                      Privacy Policy
                    </a>
                  </div>
                  <div className="space-y-2 text-gray-600 dark:text-gray-400">
                    <a href="/terms" className="hover:text-accent block">
                      Terms of Service
                    </a>
                    <a href="/contact" className="hover:text-accent block">
                      Contact
                    </a>
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 py-4 text-center text-xs text-gray-500 dark:text-gray-400">
                © {new Date().getFullYear()} The Relationships Lab · All rights reserved.
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

/* 🌗 Theme Toggle Button */
function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
      aria-label="Toggle Dark Mode"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}




