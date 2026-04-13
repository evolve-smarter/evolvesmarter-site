import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "electric-blue": "#0066FF",
        gold: "#FFD700",
        neon: "#00FF41",
        "dark-bg": "#0A0A0A",
        "dark-card": "#111111",
        "dark-border": "#1A1A1A",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "Inter", "sans-serif"],
        mono: ["var(--font-mono)", "Courier New", "monospace"],
      },
      animation: {
        "gradient-mesh": "gradient-mesh 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 6s ease-in-out infinite 2s",
        "float-delay2": "float 6s ease-in-out infinite 4s",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        ticker: "ticker 30s linear infinite",
        scanline: "scanline 4s linear infinite",
      },
      keyframes: {
        "gradient-mesh": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 20px rgba(0,102,255,0.4)" },
          "50%": { opacity: "0.8", boxShadow: "0 0 40px rgba(0,102,255,0.8)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        ticker: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
      backgroundSize: {
        "300%": "300% 300%",
      },
    },
  },
  plugins: [],
};

export default config;
