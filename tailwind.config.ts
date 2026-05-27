import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070D",
          900: "#0A0E1A",
          800: "#0F1424",
          700: "#161B30",
        },
        gold: {
          50: "#FBF6E5",
          100: "#F4E9C2",
          200: "#E8D097",
          300: "#DABE6E",
          400: "#D4AF37",
          500: "#B8932A",
          600: "#8E6F1E",
        },
        cream: "#FAF6EE",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #E8D097 0%, #D4AF37 45%, #8E6F1E 100%)",
        "gold-shine":
          "linear-gradient(110deg, transparent 30%, rgba(232,208,151,0.6) 50%, transparent 70%)",
        "radial-gold":
          "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.18) 0%, transparent 60%)",
      },
      boxShadow: {
        glass:
          "0 8px 32px 0 rgba(0,0,0,0.45), inset 0 1px 0 0 rgba(255,255,255,0.08)",
        gold: "0 10px 40px -10px rgba(212,175,55,0.45)",
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        "float-slow": "float 14s ease-in-out infinite",
        shimmer: "shimmer 3.5s linear infinite",
        "fade-up": "fadeUp 0.9s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-22px) translateX(8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
