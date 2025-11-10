/** @type {import('tailwindcss').Config} */
import typography from "@tailwindcss/typography";

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",       // App Router pages
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",     // Optional Pages Router
    "./components/**/*.{js,ts,jsx,tsx,mdx}",// Reusable components
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        serif: ["Merriweather", "ui-serif", "Georgia"],
      },
      colors: {
        // Light theme (pastel tones)
        background: "#FAFAFA",
        "bg-2": "#F5F3FF",
        primary: "#4C51BF",     // Indigo
        accent: "#F6AD55",      // Warm amber
        foreground: "#1A202C",  // Text
        // Dark mode (softer, muted pastels)
        dark: {
          background: "#1C1C28",
          "bg-2": "#2B2B3B",
          primary: "#A5B4FC",   // Soft indigo-lavender
          accent: "#FCDAB7",    // Warm peach accent
          foreground: "#E2E8F0",// Light gray text
        },
      },

      // 🌬️ Breathing Glow Animation
      keyframes: {
        "breathing-glow": {
          "0%, 100%": {
            background: "radial-gradient(circle at 50% 50%, rgba(166, 193, 238, 0.15), transparent 70%)",
            transform: "scale(1)",
          },
          "50%": {
            background: "radial-gradient(circle at 50% 50%, rgba(203, 213, 255, 0.25), transparent 70%)",
            transform: "scale(1.05)",
          },
        },
      },
      animation: {
        "breathing-glow": "breathing-glow 8s ease-in-out infinite",
      },

      typography: (theme) => ({
        DEFAULT: {
          css: {
            maxWidth: "none",
            color: theme("colors.foreground"),
            a: {
              color: theme("colors.primary"),
              textDecoration: "underline",
            },
            code: {
              backgroundColor: theme("colors.gray.100"),
              padding: "2px 4px",
              borderRadius: "4px",
              fontSize: "0.875em",
            },
            pre: {
              backgroundColor: theme("colors.gray.900"),
              color: theme("colors.gray.100"),
              padding: "1rem",
              borderRadius: "0.5rem",
              overflowX: "auto",
            },
            blockquote: {
              borderLeftColor: theme("colors.primary"),
              color: theme("colors.gray.700"),
            },
          },
        },
        dark: {
          css: {
            color: theme("colors.dark.foreground"),
            a: { color: theme("colors.dark.accent") },
            code: { backgroundColor: theme("colors.dark.bg-2") },
            pre: { backgroundColor: theme("colors.dark.bg-2") },
            blockquote: { borderLeftColor: theme("colors.dark.accent") },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

