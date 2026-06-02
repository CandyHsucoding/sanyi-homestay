/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f4f7ee",
          100: "#e2ead4",
          300: "#aabd83",
          500: "#637d3b",
          700: "#3d5128",
          900: "#223019"
        },
        cream: "#f7edda",
        parchment: "#fbf6ea",
        wood: "#8b5e34",
        bark: "#4f3524",
        tung: "#fffdf7",
        clay: "#b46d42"
      },
      boxShadow: {
        soft: "0 18px 55px rgba(61, 81, 40, 0.16)",
        card: "0 14px 35px rgba(79, 53, 36, 0.12)"
      },
      fontFamily: {
        sans: [
          "Noto Sans TC",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "sans-serif"
        ],
        serif: ["Noto Serif TC", "serif"]
      },
      backgroundImage: {
        paper:
          "radial-gradient(circle at 16% 22%, rgba(255,255,255,.78) 0 2px, transparent 3px), linear-gradient(135deg, rgba(255,253,247,.95), rgba(247,237,218,.95))"
      }
    },
  },
  plugins: [],
};
