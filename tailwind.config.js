/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Palette locked in .tastemaker/style-lock.md (elegant / light, seed 7).
      colors: {
        primary: "#237c88", // accent: links, active states. Text-safe on paper only, not on surface.
        secondary: "#6b6457", // muted text. Text-safe on paper and surface.
        ink: "#1e1a11",
        paper: "#faf7ee",
        surface: "#f0ede4",
        line: "#e0dcd4",
      },
      fontFamily: {
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [
    // A variant, not a screen: a raw screen would disable Tailwind's max-* variants.
    function ({ addVariant }) {
      addVariant("hoverable", "@media (hover: hover) and (pointer: fine)");
    },
  ],
};
