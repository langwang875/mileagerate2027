/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b1b2b",
        road: "#123a5c",
        brand: {
          50: "#eef7f4",
          100: "#d6ece4",
          200: "#aed9ca",
          300: "#7cbfa9",
          400: "#4a9f86",
          500: "#2f8369",
          600: "#226a55",
          700: "#1d5545",
          800: "#1a4538",
          900: "#173a30",
        },
        accent: "#c2410c",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: { prose65: "70ch" },
      boxShadow: {
        card: "0 1px 2px rgba(11,27,43,.06), 0 8px 24px -12px rgba(11,27,43,.18)",
      },
    },
  },
  plugins: [],
};
