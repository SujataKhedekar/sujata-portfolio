/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  // Project accent colors are applied via dynamic class names (text-${color}),
  // so Tailwind's scanner can't see them — list them explicitly.
  safelist: ["text-sky", "text-bluegreen", "text-amber", "text-orange"],
  theme: {
    extend: {
      colors: {
        // Five-color brand palette (+ neutral near-black background).
        background: "#172421",
        sky: "#F7F4ED",
        bluegreen: "#93B7A2",
        deepspace: "#172421",
        amber: "#F4D35E",
        orange: "#F26B4F",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
