/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  safelist: [
    {
      pattern:
        /^(bg|text|border|ring|hover:bg|hover:text|focus:bg|focus:border|focus:ring|dark:bg)-(primary|secondary|surface|danger|success|warning|accent|muted|white)(-\d+)?$/,
    },
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1c2b4a",
          50: "#eef1f7",
          100: "#d5dcea",
          200: "#adbbd5",
          300: "#7e97bc",
          400: "#5576a3",
          600: "#16233b",
          700: "#101a2c",
        },
        secondary: {
          DEFAULT: "#6B7280",
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          600: "#4B5563",
        },
        surface: {
          DEFAULT: "#ede8de",
          50: "#faf8f5",
          100: "#f5f0e8",
          200: "#ede8de",
          300: "#e0d9cd",
          400: "#cfc7b9",
        },
        success: {
          DEFAULT: "#059669",
          50: "#DDEFED",
          100: "#E6F7F1",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          600: "#047857",
        },
        danger: {
          DEFAULT: "#EF4444",
          50: "#FEF2F2",
          100: "#FEE2E2",
          200: "#FECACA",
          300: "#FCA5A5",
          400: "#F87171",
          600: "#B91C1C",
        },
        warning: {
          DEFAULT: "#F59E0B",
          600: "#D97706",
        },
        accent: {
          DEFAULT: "#8B5CF6",
          600: "#7C3AED",
        },
        muted: {
          DEFAULT: "#6B7280",
          600: "#4B5563",
        },
      },
      screens: {
        mobile: { max: "767px" },
        tablet: { min: "768px", max: "1023px" },
        laptop: { min: "1024px", max: "1279px" },
        largeLaptop: { min: "1280px", max: "1535px" },
        desktop: { min: "1536px" },
        largeDesktop: { min: "1536px", max: "3072px" },
      },
    },
  },
  plugins: [],
};
