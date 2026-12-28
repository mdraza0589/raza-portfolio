/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: "#101820",
        surface: "#192630",
        card: "#202F3A",
        ink: "#E8EDF2",
        muted: "#8B9BAA",
        accent: "#4C9AFF",
        teal: "#70C1B3",
        highlight: "#A7B8CC",
      },
      fontFamily: {
        display: ["Space Grotesk", "Inter", "sans-serif"],
        headline: ["Space Grotesk", "Inter", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      spacing: {
        "container-max": "1240px",
      },
      borderRadius: {
        sm: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
      },
      boxShadow: {
        card: "0 18px 45px -24px rgba(0, 0, 0, 0.7)",
        subtle: "0 8px 30px -18px rgba(0, 0, 0, 0.55)",
      },
    },
  },
  plugins: [],
};
