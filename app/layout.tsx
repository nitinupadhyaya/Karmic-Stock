"use client";

import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import { Youtube, Linkedin, Facebook } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import 'next-pwa/register';

const inter = Inter({ subsets: ["latin"] });

/*export const metadata = {
  title: "The Relationships Lab",
  description: "Your Emotional Portfolio",
};
*/

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<{ email?: string; user_metadata?: { full_name?: string; } } | null>(null);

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



  // Utility to get initials from fullname or email
  function getInitials() {
    if (!user) return "";
    const name = user.user_metadata?.full_name || user.email || "";
    const initials = name
      .split(" ")
      .map((part) => part[0].toUpperCase())
      .join("")
      .slice(0, 2);
    return initials;
  }

  return (
    <html lang="en" className="bg-background text-foreground">
      <body className={`${inter.className} min-h-screen flex flex-col bg-gradient-to-b from-background to-[var(--bg-2)]`}>
        {/* Header */}
        <header className="w-full px-6 py-4 bg-white">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link href="/">
              <Image src="/Heart.png" alt="The Relationships Lab" width={150} height={150} className="rounded-2xl" />
            </Link>

            {/* User Info on top right */}
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold select-none">
                  {getInitials()}
                </div>
                <div className="text-gray-700 font-semibold">{user.email}</div>
                <button
                  onClick={async () => {
                  await supabase.auth.signOut();
                  router.push("/");  // <-- Redirect to homepage on logout
                  }}
                  className="ml-4 px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700"
                  >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/auth" className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
                Login
              </Link>
            )}
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex justify-center items-start px-4 py-8">
          <div className="w-full max-w-6xl">{children}</div>
        </main>

        {/* Footer (unchanged) */}
        <footer className="w-full bg-gray-50 border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold text-accent mb-2 text-gray-600">The Relationships Lab</h2>
              <p className="text-sm text mb-4 text-gray-600">Building stronger emotional bonds, one nudge at a time.</p>
              <p className="text-sm text text-gray-600 mb-4">WhatsApp Us: +919540964715</p>
              <div className="flex space-x-4">
                <a href="https://www.youtube.com/@TheRelationshipsLabs" target="_blank" className="text-gray-600 hover:text-accent">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/company/therelationshipslab/" target="_blank" className="text-gray-600 hover:text-accent">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/TheRelationshipsLab" target="_blank" className="text-gray-600 hover:text-accent">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2 text-gray-600">
                <a href="/about" className="hover:text-accent block">About Us</a>
                <a href="/careers" className="hover:text-accent block">Careers</a>
                <a href="/privacy" className="hover:text-accent block">Privacy Policy</a>
              </div>
              <div className="space-y-2 text-gray-600">
                <a href="/terms" className="hover:text-accent block">Terms of Service</a>
                <a href="/contact" className="hover:text-accent block">Contact</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} The Relationships Lab · All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}



