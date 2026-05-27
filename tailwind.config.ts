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
        // Warm editorial cream base
        cream: {
          50: "#FBF8F2",
          100: "#F5EFE3",
          200: "#EBE2CE",
          300: "#D9CCAE",
        },
        // Deep editorial ink
        ink: {
          50: "#F4F4F2",
          100: "#E1E1DC",
          400: "#5A5C5E",
          600: "#2A2D33",
          800: "#161A22",
          900: "#0B0E14",
          950: "#06080D",
        },
        // Sophisticated copper accent (not flashy gold)
        copper: {
          50: "#FBEFE7",
          100: "#F4D8C2",
          200: "#E5B391",
          300: "#D08C61",
          400: "#B45A3C",
          500: "#964430",
          600: "#763425",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "-0.025em",
      },
      backgroundImage: {
        "copper-gradient":
          "linear-gradient(135deg, #D08C61 0%, #B45A3C 50%, #763425 100%)",
        "cream-mesh":
          "radial-gradient(at 0% 0%, rgba(212, 140, 97, 0.08) 0%, transparent 50%), radial-gradient(at 100% 0%, rgba(180, 90, 60, 0.06) 0%, transparent 50%), radial-gradient(at 50% 100%, rgba(217, 204, 174, 0.12) 0%, transparent 50%)",
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(11,14,20,0.04), 0 16px 40px -12px rgba(11,14,20,0.10)",
        lift: "0 30px 60px -20px rgba(11,14,20,0.18), 0 12px 24px -12px rgba(11,14,20,0.10)",
        ink: "0 24px 60px -20px rgba(11,14,20,0.45)",
      },
      animation: {
        "float-soft": "float-soft 9s ease-in-out infinite",
        "float-slower": "float-soft 14s ease-in-out infinite",
        "rise": "rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "marquee": "marquee 40s linear infinite",
        "spin-slow": "spin 24s linear infinite",
      },
      keyframes: {
        "float-soft": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(8px, -18px, 0)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
