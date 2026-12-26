// app/layout.tsx
import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next"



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

export const metadata = {
  title: {
    default: 'The Relationshipsss Lab – Emotional clarity & communication support',
    template: '%s | The Relationships Lab',
  },
  description:
    'Science-backed emotional clarity tools rooted in psychology and Indian wisdom. Breakup healing, communication clarity, and grounded emotional support.',
  keywords: [
    'breakup recovery',
    'emotional clarity',
    'relationship healing',
    'CBT tools',
    'Indian psychology',
    'communication clarity',
  ],
  openGraph: {
    title: 'The Relationships Lab',
    description:
      'Calm, structured emotional support grounded in psychology and Indian wisdom.',
    url: 'https://www.therelationshipslab.com',
    siteName: 'The Relationships Lab',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
  icons: {
    icon: '/images/icon.png',
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable}`}
    >
       

      <body className="font-sans antialiased bg-[#FBF8F0] text-neutral-800 min-h-screen">  
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Header />
          <main className="pt-[80px] pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
              {children}
               <Analytics />
            </div>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
