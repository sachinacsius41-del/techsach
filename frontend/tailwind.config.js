
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#FBEFEF",
          light: "#FFE2E2",
          lavender: "#C5B3D3",
          text: "#25212B",
          muted: "#746C79",
        },
      },
      fontFamily: {
        sans: ["Axiome SM", "sans-serif"],
        mono: ["Axiome Mono", "monospace"],
      },
      fontWeight: {
        semibold: "600",
      },
    },
  },
  plugins: [],
};
