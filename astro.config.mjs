// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output only: Cloudflare serves the files from dist/ for free (see wrangler.jsonc).
export default defineConfig({
  site: 'https://tsiupin.dev',
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // /formats is a hidden page sent to clients by link: noindex and kept out of the sitemap.
      filter: (page) => !/\/formats\/?$/.test(page),
      i18n: { defaultLocale: 'uk', locales: { uk: 'uk', en: 'en' } },
    }),
  ],
});
