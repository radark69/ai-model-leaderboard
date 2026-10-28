import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Cormorant Garamond", "Georgia", "serif"],
      },
      colors: {
        brand: {
          canvas: "#0b1020",
          surface: "#11192c",
          "surface-elevated": "#1b2842",
          "surface-soft": "#16213a",
          ink: "#f0f4ff",
          "ink-muted": "#a5b0c8",
          "ink-subtle": "#91a0bc",
          hairline: "#273650",
          "hairline-strong": "#3a4c6d",
        },
        terracotta: {
          DEFAULT: "#8ea7ff",
          light: "#b1c3ff",
          dark: "#718ce0",
          muted: "#647ab3",
          glow: "rgba(142, 167, 255, 0.3)",
        },
        amber: {
          glow: "rgba(232, 165, 90, 0.3)",
        },
        teal: {
          glow: "rgba(93, 184, 166, 0.3)",
        },
      },
      borderRadius: {
        card: "12px",
        "card-lg": "16px",
        button: "8px",
      },
      boxShadow: {
        glow: "0 0 20px rgba(142, 167, 255, 0.15)",
        "glow-lg": "0 0 40px rgba(142, 167, 255, 0.2)",
        card: "0 0 0 1px rgba(42, 39, 36, 0.8)",
        "card-hover": "0 0 0 1px rgba(142, 167, 255, 0.2), 0 4px 20px rgba(0, 0, 0, 0.3)",
        tier: "0 0 12px rgba(142, 167, 255, 0.25)",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 8px rgba(142, 167, 255, 0.2)" },
          "50%": { boxShadow: "0 0 20px rgba(142, 167, 255, 0.4)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.85)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "count-up": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "orb-drift": {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(20px, -15px) scale(1.05)" },
          "66%": { transform: "translate(-10px, 10px) scale(0.95)" },
          "100%": { transform: "translate(0, 0) scale(1)" },
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
        "scale-in": "scale-in 0.4s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "orb-drift": "orb-drift 12s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "shimmer-gradient":
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)",
      },
    },
  },
  plugins: [],
}

export default config

