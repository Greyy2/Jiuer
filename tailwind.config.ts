import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F1",
        ivory: "#FFFDF9",
        blush: {
          50: "#FFF5F7",
          100: "#FFE4EC",
          200: "#FFCCD8",
          300: "#FFAEC2",
          400: "#F8719D",
          500: "#EE4680",
        },
        sage: {
          100: "#EAF0E8",
          200: "#D5E2D1",
          500: "#78917B",
          700: "#405B49",
          900: "#283A2E",
        },
        mint: {
          100: "#EDFDF5",
          200: "#D1FAE5",
          400: "#34D399",
        },
        sky: {
          100: "#F0F9FF",
          200: "#E0F2FE",
          400: "#60A5FA",
        },
        butter: {
          100: "#FFFBEB",
          200: "#FEF3C7",
          300: "#FDE68A",
          400: "#F59E0B",
        },
        cocoa: {
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#2B2320",
          900: "#1F2937",
        },
      },
      fontFamily: {
        display: ["var(--font-fredoka)", "var(--font-nunito)", "ui-rounded", "sans-serif"],
        sans: ["var(--font-nunito)", "var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        hand: ["var(--font-patrick-hand)", "cursive"],
      },
      boxShadow: {
        pop: "0 2px 8px 0 rgba(238,70,128,0.08)",
        "pop-lg": "0 4px 16px 0 rgba(238,70,128,0.12)",
        sticker: "0 5px 0 #2B2320",
        "sticker-hover": "0 8px 0 #2B2320",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(4deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        wiggle: "wiggle 2.4s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
}

export default config
