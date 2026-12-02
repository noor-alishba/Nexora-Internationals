import type { Config } from "tailwindcss";

/**
 * Nexora design system — American red, white & blue.
 * Premium flag red is a primary brand colour (not an accent). Navy carries depth, corporate blue carries structure.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#040A1C",
          900: "#071433",
          800: "#0B1F4D",
          700: "#102A66",
        },
        blue: {
          DEFAULT: "#1E4DB7",
          600: "#1E4DB7",
          500: "#2F6BFF",
          300: "#8DB0FF",
          100: "#E3ECFF",
        },
        red: {
          DEFAULT: "#8B1E2D",
          700: "#B0141F",
          600: "#8B1E2D",
          500: "#A12A38",
          300: "#D9A0A6",
          100: "#F3E3E5",
        },
        paper: "#F5F7FC",
        ink: "#0A1124",
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8.2vw, 8.5rem)", { lineHeight: "0.92", letterSpacing: "-0.045em" }],
        "display-lg": ["clamp(2.5rem, 5.6vw, 5.5rem)", { lineHeight: "0.96", letterSpacing: "-0.04em" }],
        "display-md": ["clamp(2rem, 3.8vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        "display-sm": ["clamp(1.5rem, 2.4vw, 2.1rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },
      maxWidth: { site: "1360px" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        pulseDot: { "0%,100%": { opacity: "1", transform: "scale(1)" }, "50%": { opacity: ".4", transform: "scale(.7)" } },
        stripes: { from: { backgroundPosition: "0 0" }, to: { backgroundPosition: "56px 0" } },
        floor: { from: { backgroundPosition: "0 0" }, to: { backgroundPosition: "0 80px" } },
        dash: { to: { strokeDashoffset: "-780" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        shimmer: { "0%,100%": { opacity: ".45" }, "50%": { opacity: "1" } },
        "reveal-up": { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-fast": "marquee 24s linear infinite",
        "spin-slow": "spin-slow 40s linear infinite",
        "pulse-dot": "pulseDot 1.8s ease-in-out infinite",
        stripes: "stripes 2.4s linear infinite",
        floor: "floor 3s linear infinite",
        dash: "dash 4s linear infinite",
        "dash-slow": "dash 7s linear infinite",
        float: "float 9s ease-in-out infinite",
        shimmer: "shimmer 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
