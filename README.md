# tsiupin.dev

[![Build](https://github.com/Weretik/tsiupin-dev/actions/workflows/build.yml/badge.svg)](https://github.com/Weretik/tsiupin-dev/actions/workflows/build.yml)
[![Live site](https://img.shields.io/badge/live-tsiupin.dev-4FD8FF)](https://tsiupin.dev)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)

Business-card site of Vitaliy Tsiupin: business process automation and AI integration for manufacturers and trading
companies in Ukraine. Live at **[tsiupin.dev](https://tsiupin.dev)**.

![Home page, dark and light themes](docs/images/home.png)

## What it is

- A static site on [Astro](https://astro.build) with TypeScript: no backend, no client framework, almost no
  JavaScript (only the theme button).
- A home page and three service landing pages, one per client search: AI process automation, 1C integration and a
  fast SEO catalog site ([feature](docs/features/service-pages.md), [ADR-0001](docs/adr/0001-service-landing-pages.md)).
- Two languages: Ukrainian at `/` (default) and English at `/en/`, with `hreflang` between them.
- Light and dark themes. The page follows the system theme until the visitor presses the theme button; the choice is
  kept in `localStorage`.
- Hosting on Cloudflare Workers, static assets only, so it stays on the free plan. Every merge to `main` builds and
  deploys automatically. See [docs/deploy.md](docs/deploy.md).

## Results

| Check | Result |
| --- | --- |
| PageSpeed Insights, mobile (December 2026) | Performance 100, Accessibility 100, Best Practices 100, SEO 100 |
| Largest Contentful Paint, mobile | 0.9 s |
| Cumulative Layout Shift | 0 |

## Stack

| Part | Tool |
| --- | --- |
| Site generator | Astro (static output, i18n routing) |
| Language | TypeScript |
| Sitemap | `@astrojs/sitemap` with hreflang |
| Font | Manrope, self-hosted variable font |
| Hosting | Cloudflare Workers static assets, deployed by Workers Builds |
| CI | GitHub Actions: `npm ci && npm run build` on every pull request and push to `main` |

## Commands

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static files in dist/
npm run check:pages  # SEO check of the built pages (after build)
npm run preview   # serve dist/ locally
```

## Where things are

| Path | What |
| --- | --- |
| `src/i18n/uk.ts`, `src/i18n/en.ts` | All texts, one file per language, same shape (`src/i18n/types.ts`) |
| `src/data/contacts.ts` | Phone, Telegram, e-mail, LinkedIn, GitHub |
| `src/components/sections/` | Home page sections in page order |
| `src/i18n/services/` | Service pages: one data file per service with both languages, shared labels, the list |
| `src/components/service/` | Service page template and its sections |
| `src/pages/[...service].astro` | Builds every service page route in both languages |
| `src/seo/` | JSON-LD graphs of the home page and service pages |
| `scripts/check-pages.mjs` | SEO check of `dist/`: one H1, title, description, canonical, hreflang, JSON-LD, links, sitemap |
| `docs/features/`, `docs/adr/` | Feature descriptions and architecture decisions |
| `src/components/layout/` | Header, theme button, footer |
| `src/styles/global.css` | Colours for both themes and shared styles |
| `public/` | Photo, favicons and web manifest, Open Graph image, robots.txt |
| `docs/images/` | README screenshot and the GitHub social preview |
| `wrangler.jsonc` | Cloudflare config: static files from `dist/` only |

To change a text, edit it in both language files.

## SEO

- Titles and descriptions per language in `src/i18n/*.ts` (`meta`); H2 and H3 carry the search phrases. Each service
  page has its own title, description, H1 and JSON-LD (`Service` with the minimum price, `BreadcrumbList`, `FAQPage`).
- `src/layouts/Base.astro`: canonical (from the page's `paths`), hreflang `uk` / `en` / `x-default`, Open Graph (`public/og.jpg`, 1200×630),
  JSON-LD from `src/seo/` (home: `Person`, `ProfessionalService` with the audit offer, `FAQPage`, `WebSite`), font preload. The 404 page is `noindex`
  without canonical or JSON-LD, and Cloudflare returns it with status 404 (`not_found_handling`).
- `@astrojs/sitemap` writes `sitemap-index.xml` with hreflang links; `public/robots.txt` points to it.
- `public/_headers`: long cache for hashed files in `/_astro/`.
- The site is in Google Search Console and Bing Webmaster Tools with `https://tsiupin.dev/sitemap-index.xml` submitted.

## License

The code is under the [MIT License](LICENSE). The texts, photos and case figures are not covered by it: all rights reserved.
