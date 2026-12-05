import type { Config } from "tailwindcss";

/**
 * Midnight Observatory palette (approved in Phase 2).
 * Legacy keys (navy, deep, electric, soft) are re-pointed to the new values so
 * sections not yet redesigned keep working until Phase 4.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#080A12",
        graphite: "#111522",
        cyan: "#54DFFF",
        electric: "#087CFF",
        violet: "#786BFF",
        soft: "#F1F3FA",
        navy: "#080A12",
        deep: "#111522",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: { glow: "0 0 40px -10px rgba(84,223,255,.4)" },
    },
  },
  plugins: [],
};
export default config;
