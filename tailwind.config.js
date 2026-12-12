/** @type {import('tailwindcss').Config} */

// Palette colours come from the CSS variables in app/globals.css, so opacity
// modifiers like bg-burgundy/20 keep working.
const fromVar = (name) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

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
        burgundy: fromVar("burgundy"),
        ivory: fromVar("ivory"),
        charcoal: fromVar("charcoal"),
        coral: fromVar("coral"),
        beige: fromVar("beige"),
        grey: fromVar("grey"),
        // Legacy names used throughout the components, mapped onto the palette.
        white: fromVar("ivory"),
        black: fromVar("charcoal"),
        background: fromVar("charcoal"),
        sky: fromVar("ivory"),
        bluegreen: fromVar("grey"),
        deepspace: fromVar("charcoal"),
        amber: fromVar("beige"),
        orange: fromVar("coral"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
