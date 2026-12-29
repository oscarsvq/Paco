// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// URLs absolutas (canonical, OG, sitemap): Vercel informa del dominio de producción de cada proyecto; SITE_URL lo sustituye.
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL: dominioVercel } = process.env;

export default defineConfig({
  site: SITE_URL ?? (dominioVercel ? `https://${dominioVercel}` : 'http://localhost:4321'),
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: { plugins: [tailwindcss()] },
});
