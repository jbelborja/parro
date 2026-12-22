/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.{js,jsx,ts,tsx}",
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("@jbelborja/expo-kit/tailwind-preset")],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        "primary-light": "#1e293b",
        accent: "#3b82f6",
        "accent-hover": "#2563eb",
        bg: "#f8fafc",
        body: "#334155",
        muted: "#94a3b8",
        border: "#e2e8f0",
      },
      fontFamily: {
        sans: ["Inter"],
      },
    },
  },
  plugins: [],
};
