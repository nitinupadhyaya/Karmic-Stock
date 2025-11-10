/** @type {import('tailwindcss').Config} */
import typography from "@tailwindcss/typography";

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        serif: ["Merriweather", "Georgia", "serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#00b386", // Groww teal
          dark: "#008e6d",
          light: "#ccf5e9",
        },
        background: {
          light: "#f9fafb",
          dark: "#0b0b0f",
        },
        surface: {
          light: "#ffffff",
          dark: "#16161d",
        },
        text: {
          light: "#1a202c",
          dark: "#e2e8f0",
          mutedLight: "#4a5568",
          mutedDark: "#a0aec0",
        },
      },
      boxShadow: {
        subtle: "0 2px 8px rgba(0,0,0,0.06)",
        card: "0 4px 16px rgba(0,0,0,0.08)",
        header: "0 1px 4px rgba(0,0,0,0.05)",
      },
      transitionDuration: {
        DEFAULT: "300ms",
      },
    },
  },
  plugins: [typography],
};
