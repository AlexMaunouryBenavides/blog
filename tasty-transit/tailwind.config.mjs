/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        text: "#1D32BF",
        accent: "#F21D39",
        bg: "#EDEFFC",
      },
      fontFamily: {
        title: ["Antic Didone", "serif"],
        body: ["Libre Franklin", "sans-serif"],
      },
    },
  },
  plugins: [],
};
