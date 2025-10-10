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
      typography: {
        DEFAULT: {
          css: {
            color: "#1D32BF",
            maxWidth: "none",
            a: {
              color: "#F21D39",
              textDecoration: "none",
              "&:hover": {
                color: "#d11a32",
                textDecoration: "underline",
              },
            },
            h1: {
              color: "#FF0000",
              fontSize: "1.5rem",
              fontWeight: "700",
              paddingTop: "1rem",
              paddingBottom: "1rem",
              fontFamily: "Antic Didone, serif",
            },
            h2: {
              color: "#FF0000",
              fontSize: "1.5rem",
              fontWeight: "700",
              paddingTop: "1rem",
              paddingBottom: "1rem",
              fontFamily: "Antic Didone, serif",
            },
            h3: {
              color: "#FF0000",
              fontSize: "1.5rem",
              fontWeight: "700",
              paddingTop: "1rem",
              paddingBottom: "1rem",
              fontFamily: "Antic Didone, serif",
            },
            h4: {
              color: "#FF0000",
              fontSize: "1.5rem",
              fontWeight: "700",
              paddingTop: "1rem",
              paddingBottom: "1rem",
              fontFamily: "Antic Didone, serif",
            },
            p: {
              fontSize: "0.875rem",
              lineHeight: "1.5rem",
            },
            ul: {
              fontSize: "0.875rem",
            },
            ol: {
              fontSize: "0.875rem",
            },
            li: {
              fontSize: "0.875rem",
            },
            img: {
              width: "100%",
              height: "400px",
              objectFit: "cover",
              borderRadius: "0.5rem",
              paddingTop: "1rem",
              paddingBottom: "1rem",
              display: "block",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            },
            hr: {
              borderColor: "rgba(29, 50, 191, 0.2)",
              marginTop: "2rem",
              marginBottom: "2rem",
              borderTopWidth: "1px",
            },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
