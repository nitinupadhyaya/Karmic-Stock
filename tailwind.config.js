import typography from "@tailwindcss/typography";

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",       // App Router pages
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",     // Optional Pages Router
    "./components/**/*.{js,ts,jsx,tsx,mdx}",// Reusable components
    "./focus-dashboard/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class", // Use .dark class for dark mode
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        serif: ["Merriweather", "ui-serif", "Georgia"],
      },
      colors: {
        primary: "#4C51BF",    // your brand color
        accent: "#F6AD55",     // secondary color
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            maxWidth: "none", // allow full-width markdown
            color: theme("colors.gray.800"),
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
            color: theme("colors.gray.200"),
            a: { color: theme("colors.accent") },
            code: { backgroundColor: theme("colors.gray.800") },
            pre: { backgroundColor: theme("colors.gray.800") },
            blockquote: { borderLeftColor: theme("colors.accent") },
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};



