// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import todoReport from './scripts/todo-report.mjs';

// TODO(domain): replace with your custom domain once you have one.
// This is used for canonical URLs, Open Graph tags and the sitemap.
const SITE_URL = 'https://saundarya-subramaniam.vercel.app';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({ filter: (page) => !/\/(404|__frame)/.test(page) }),
    todoReport(),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Inline (empty) PostCSS config so Vite doesn't pick up a stray config
    // from a parent folder. Tailwind v4 runs through its Vite plugin instead.
    css: { postcss: { plugins: [] } },
  },
});
