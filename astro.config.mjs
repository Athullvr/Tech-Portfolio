// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Absolute site URL is needed for canonical + Open Graph tags.
// Set SITE_URL in Vercel (e.g. your custom domain); otherwise Vercel's
// production URL is used, falling back to localhost for local builds.
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:4321');

export default defineConfig({
  site,
  output: 'static',
  // Keep source whitespace: compression was eating spaces between text and inline <code>/<a> at line breaks.
  compressHTML: false,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
