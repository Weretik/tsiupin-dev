// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output only: Cloudflare serves the files from dist/ for free (see wrangler.jsonc).
export default defineConfig({
  site: 'https://tsiupin.dev',
  output: 'static',
  trailingSlash: 'ignore',
  // The CSS is small (about 20 KB), so it goes into each page: no render-blocking request before the first paint.
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // Every deploy follows a content merge, so the build date is when the pages last changed.
      lastmod: new Date(),
      // /formats (sent to clients by link) is hidden: noindex, kept out of the sitemap.
      filter: (page) => !/\/formats\/?$/.test(page),
      i18n: { defaultLocale: 'uk', locales: { uk: 'uk', en: 'en', ru: 'ru' } },
    }),
  ],
});
