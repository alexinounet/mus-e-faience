import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "var(--color-ivory)",
        faience: "var(--color-faience)",
        sand: "var(--color-sand)",
        mist: "var(--color-mist)",
        terracotta: "var(--color-terracotta)",
        ink: "var(--color-ink)",
      },
      boxShadow: {
        card: "0 16px 40px rgba(30, 52, 66, 0.08)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "faience-grid": "url('/patterns/faience-grid.svg')",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
