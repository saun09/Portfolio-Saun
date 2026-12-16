// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO(domain): replace with your custom domain once you have one.
// This is used for canonical URLs, Open Graph tags and the sitemap.
const SITE_URL = 'https://saundarya-subramaniam.vercel.app';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/_directions') }),
  ],
  vite: { plugins: [tailwindcss()] },
});
