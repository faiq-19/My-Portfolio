/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        strong: "rgb(var(--line-strong) / <alpha-value>)",
        fill: "rgb(var(--fill) / <alpha-value>)",
        "on-fill": "rgb(var(--on-fill) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        tint: "rgb(var(--tint) / <alpha-value>)",
        deep: "rgb(var(--deep) / <alpha-value>)",
        teal: "rgb(var(--teal) / <alpha-value>)",
        btn: "rgb(var(--btn) / <alpha-value>)",
        "on-btn": "rgb(var(--on-btn) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Geist", "system-ui", "sans-serif"],
        mono: ["'Geist Mono'", "ui-monospace", "monospace"],
        hand: ["Caveat", "cursive"],
      },
    },
  },
  plugins: [],
};
