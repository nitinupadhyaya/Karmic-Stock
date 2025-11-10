"use client";

import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { supabase } from "@/lib/supabaseClient";
import {
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Youtube,
  Linkedin,
  Facebook,
} from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

interface UserProfile {
  email?: string;
  user_metadata?: { full_name?: string };
}

function Header({ user, onLogout }: { user: UserProfile | null; onLogout: () => void }) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="w-full bg-white dark:bg-surface-dark shadow-header border-b border-gray-100 dark:border-gray-800 transition-colors duration-500">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/Heart.png"
            alt="The Relationships Lab"
            width={36}
            height={36}
            className="rounded-md"
          />
          <span className="font-semibold text-lg text-gray-800 dark:text-gray-100">
            The Relationships Lab
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-gray-700" />
            )}
          </button>

          {user ? (
            <button onClick={onLogout} className="btn-outline">Logout</button>
          ) : (
            <Link href="/auth" className="btn-primary">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Auth session
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  // Background music
  useEffect(() => {
    const audio = new Audio("/audio/IkOnkar.mp3");
    audio.loop = true;
    audioRef.current = audio;
    if (isPlaying) audio.play().catch(() => {});
    return () => audio.pause();
  }, [isPlaying]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background-light dark:bg-background-dark transition-colors duration-500`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Header user={user} onLogout={handleLogout} />

          {/* Floating Music Button */}
          <button
            onClick={toggleMusic}
            className="fixed bottom-6 right-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full p-3 shadow-lg hover:scale-105 transition-transform z-50"
          >
            {isPlaying ? (
              <Volume2 className="h-6 w-6 text-brand" />
            ) : (
              <VolumeX className="h-6 w-6 text-gray-500 dark:text-gray-300" />
            )}
          </button>

          <main className="min-h-[80vh] py-10 bg-background-light dark:bg-background-dark transition-colors duration-500">
            <div className="container">{children}</div>
          </main>

          <footer className="py-8 border-t border-gray-200 dark:border-gray-700 text-center text-sm">
            <div className="container flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-600 dark:text-gray-400">
                © {new Date().getFullYear()} The Relationships Lab. All rights reserved.
              </p>
              <div className="flex gap-4">
                <a href="https://www.youtube.com/@TheRelationshipsLabs" target="_blank"><Youtube className="w-5 h-5 text-gray-500 hover:text-brand transition"/></a>
                <a href="https://www.linkedin.com/company/therelationshipslab/" target="_blank"><Linkedin className="w-5 h-5 text-gray-500 hover:text-brand transition"/></a>
                <a href="https://www.facebook.com/TheRelationshipsLab" target="_blank"><Facebook className="w-5 h-5 text-gray-500 hover:text-brand transition"/></a>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}

