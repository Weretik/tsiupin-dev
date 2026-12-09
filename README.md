# tsiupin.dev

[![Build](https://github.com/Weretik/tsiupin-dev/actions/workflows/build.yml/badge.svg)](https://github.com/Weretik/tsiupin-dev/actions/workflows/build.yml)
[![Live site](https://img.shields.io/badge/live-tsiupin.dev-4FD8FF)](https://tsiupin.dev)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue)](LICENSE)

Business-card site of Vitaliy Tsiupin: business process automation and AI integration for manufacturers and trading
companies in Ukraine. Live at **[tsiupin.dev](https://tsiupin.dev)**.

![Home page, dark and light themes](docs/images/home.png)

## What it is

- A static site on [Astro](https://astro.build) with TypeScript: no backend, no client framework, almost no
  JavaScript (the theme button and closing the menu).
- A multi-page site under one main menu: four service pages, one per client search (AI process automation,
  accounting system and CRM, SEO catalog site, process audit), plus cases, prices, about and contact pages
  ([structure](docs/features/site-structure.md), [ADR-0001](docs/adr/0001-service-landing-pages.md),
  [ADR-0002](docs/adr/0002-multipage-site-with-main-menu.md)).
- Three languages: Ukrainian at `/` (default), English at `/en/` and Russian at `/ru/`, with `hreflang` between them
  ([ADR-0003](docs/adr/0003-russian-version.md)).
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
| Sitemap | `@astrojs/sitemap` with hreflang and `lastmod` |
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
| `src/i18n/content/` | Texts of the home and inner pages, one file per language, same shape (`src/i18n/types.ts`) |
| `src/i18n/formats/` | Texts of the prices page (formats, price list, payment), one file per language |
| `src/i18n/pages.ts` | Languages (`langs`, `locales`), page keys and paths in every language |
| `src/i18n/services/` | Service pages: `texts/<service>/` one file per language, `model/` types, labels, list |
| `src/data/contacts.ts` | Phone, Telegram, e-mail, LinkedIn, GitHub |
| `src/components/layout/` | Page frame, header, main menu, footer, theme button |
| `src/components/pages/` | Templates of the home page and the inner pages |
| `src/components/prices/` | The prices page: summary and tabs |
| `src/components/sections/` | `home/` sections of the home page, `blocks/` sections used on several pages |
| `src/components/service/` | Service page template and its sections |
| `src/pages/` | Routes; `[...service].astro` and `[...page].astro` build the service and inner pages in every language |
| `src/seo/` | JSON-LD graphs per page kind |
| `scripts/check-pages.mjs` | SEO check of `dist/`: one H1, title and description (with length limits), canonical, hreflang, JSON-LD, links, sitemap |
| `docs/features/`, `docs/adr/` | Site structure and architecture decisions |
| `src/styles/global.css` | Colours for both themes and shared styles |
| `public/` | Photo, favicons and web manifest, Open Graph image, robots.txt |
| `docs/images/` | README screenshot and the GitHub social preview |
| `wrangler.jsonc` | Cloudflare config: static files from `dist/` only |

To change a text, edit it in every language file (uk, en, ru).

## SEO

- Every page has its own title, description and H1 for its search query (`meta` in `src/i18n/content/<lang>.ts` and `src/i18n/page-meta.ts`,
  `meta` in each service file). Service pages add JSON-LD `Service` with the minimum price, `BreadcrumbList` and
  `FAQPage`; inner pages `WebPage` / `AboutPage` / `ContactPage` with `BreadcrumbList`.
- `src/layouts/Base.astro`: canonical (from the page's `paths`), hreflang `uk` / `en` / `ru` / `x-default`, Open Graph (a card per page in `public/og/v2/`, made by `npm run og:images`; the home card for hidden pages, 1200×630),
  JSON-LD from `src/seo/` (home: `Person`, `ProfessionalService` with the audit offer, `FAQPage`, `WebSite`), font preload. The 404 page is `noindex`
  without canonical or JSON-LD, and Cloudflare returns it with status 404 (`not_found_handling`).
- `@astrojs/sitemap` writes `sitemap-index.xml` with hreflang links; `public/robots.txt` points to it.
- `public/_headers`: long cache for hashed files in `/_astro/`.
- The site is in Google Search Console and Bing Webmaster Tools with `https://tsiupin.dev/sitemap-index.xml` submitted.

## License

The code is under the [MIT License](LICENSE). The texts, photos and case figures are not covered by it: all rights reserved.
