// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Configured for GitHub Pages (`https://slskrishna.github.io`).
// Update `site` if you later attach a custom domain.
export default defineConfig({
  site: 'https://slskrishna.github.io',
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
