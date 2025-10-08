// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://votre-blog.com',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    domains: ['votre-blog.com'],
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});