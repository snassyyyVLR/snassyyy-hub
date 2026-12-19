// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The production URL is used for canonical links, the sitemap and social
// preview tags. Change it here if the site moves to a custom domain.
export default defineConfig({
  site: 'https://snassyyy-hub.vercel.app',
  output: 'static',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
