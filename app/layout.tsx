// app/layout.tsx
import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  Youtube,
  Linkedin,
  Facebook,
} from "lucide-react"; // lightweight icons

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "The Relationships Lab",
  description: "Your Emotional Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-background text-foreground">
      <body
        className={`${inter.className} min-h-screen flex flex-col bg-gradient-to-b from-background to-[var(--bg-2)]`}
      >
        {/* Header */}
        <header className="w-full px-6 py-4 bg-white">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link href="https://karmic-stock.vercel.app/">
            <Image
                    src="/Heart.png"
                    alt="The Relationships Lab"
                    width={150}
                    height={150}
                    className="rounded-2xl"
            />
            </Link>
            
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex justify-center items-start px-4 py-8">
          <div className="w-full max-w-6xl">{children}</div>
        </main>

        {/* Footer */}
        <footer className="w-full bg-gray-50 border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: Brand & Social */}
            <div>
              <h2 className="text-xl font-bold text-accent mb-2 text-gray-600">
                The Relationships Lab
              </h2>
              <p className="text-sm text-muted mb-4 text-gray-900">
                Building stronger emotional bonds, one nudge at a time.
              </p>
              <p className="text-sm text-gray-900 mb-4">
                Contact us:{" "}
                <a
                  href="mailto:support@relationshipslab.com"
                  className="text-accent hover:underline"
                >
                  support@relationshipslab.com
                </a>
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://www.youtube.com/@TheRelationshipsLabs"
                  target="_blank"
                  className="text-gray-600 hover:text-accent"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/therelationshipslab/"
                  target="_blank"
                  className="text-gray-600 hover:text-accent"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/TheRelationshipsLab"
                  target="_blank"
                  className="text-gray-600 hover:text-accent"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Right: Links */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2 text-gray-600">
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
              <div className="space-y-2 text-gray-600">
                <a href="/terms" className="hover:text-accent block">
                  Terms of Service
                </a>
                <a href="/contact" className="hover:text-accent block">
                  Contact
                </a>
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} The Relationships Lab · All rights
            reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}

/*
<h1 className="text-2xl font-bold text-accent text-gray-600">
              The Relationships Lab
                 
</h1>
*/
