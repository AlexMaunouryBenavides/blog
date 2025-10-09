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
            color: '#1D32BF',
            maxWidth: 'none',
            fontSize: '1rem',
            lineHeight: '1.75',
            a: {
              color: '#F21D39',
              textDecoration: 'none',
              '&:hover': {
                color: '#d11a32',
                textDecoration: 'underline',
              },
            },
            h2: {
              color: '#1D32BF',
              fontSize: '2.25rem',
              fontWeight: '700',
              marginTop: '3rem',
              marginBottom: '2rem',
              lineHeight: '2.5rem',
            },
            h3: {
              color: '#1D32BF',
              fontSize: '1.875rem',
              fontWeight: '700',
              marginTop: '2.5rem',
              marginBottom: '1.5rem',
              lineHeight: '2.25rem',
            },
            p: {
              marginTop: '1.75rem',
              marginBottom: '1.75rem',
              fontSize: '1rem',
              lineHeight: '1.75rem',
            },
            ul: {
              marginTop: '1.5rem',
              marginBottom: '1.5rem',
            },
            ol: {
              marginTop: '1.5rem',
              marginBottom: '1.5rem',
            },
            li: {
              marginTop: '0.5rem',
              marginBottom: '0.5rem',
            },
            img: {
              borderRadius: '0.75rem',
              marginTop: '2.5rem',
              marginBottom: '2.5rem',
              marginLeft: 'auto',
              marginRight: 'auto',
              maxWidth: '100%',
              height: 'auto',
              maxHeight: '300px',
              width: 'auto',
              objectFit: 'contain',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
              display: 'block',
            },
            'img + h2': {
              marginTop: '3rem',
            },
            'img + h3': {
              marginTop: '2.5rem',
            },
            'h2 + img': {
              marginTop: '2rem',
            },
            'h3 + img': {
              marginTop: '1.5rem',
            },
            'h2 + p': {
              marginTop: '1.5rem',
            },
            'h3 + p': {
              marginTop: '1.25rem',
            },
            'img + p': {
              marginTop: '2rem',
            },
            'p + img': {
              marginTop: '2rem',
            },
            'p + hr': {
              marginTop: '3rem',
            },
            'hr + p': {
              marginTop: '3rem',
            },
            'hr + h2': {
              marginTop: '3.5rem',
            },
            'hr + h3': {
              marginTop: '3rem',
            },
            'h2 + hr': {
              marginTop: '3rem',
            },
            'h3 + hr': {
              marginTop: '2.5rem',
            },
            hr: {
              borderColor: 'rgba(29, 50, 191, 0.2)',
              marginTop: '4rem',
              marginBottom: '4rem',
              borderTopWidth: '2px',
            },
            '@screen sm': {
              img: {
                maxHeight: '250px',
              },
            },
            '@screen md': {
              img: {
                maxHeight: '280px',
              },
            },
            '@screen lg': {
              img: {
                maxHeight: '300px',
              },
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
