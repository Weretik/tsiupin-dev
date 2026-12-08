# ADR-0001: One landing page per main service

**Status:** accepted · **Date:** 2026-12-08

## Context

tsiupin.dev was one page with all services on it. Clients search for a task («сайт-каталог для виробника», «автоматизація
бізнес-процесів з ШІ»), not for a name, and Google ranks a page about one task above a section of a long page. The site
must stay static, free on Cloudflare, bilingual and fast (PageSpeed 100).

## Decision

Each main service gets its own page at `/services/<slug>/` and `/en/services/<slug>/`. All service pages use one
template (`src/components/service/`) and differ only in data (`src/i18n/services/texts/<service>.ts`, both languages in
one file). Astro builds the routes from the service list with `getStaticPaths`. The layout takes the page path and its
JSON-LD from the page, and JSON-LD is built in `src/seo/`.

## Options considered

| Option | Why not |
| --- | --- |
| Keep one page, add sections and anchors | One URL cannot rank for several different queries; anchors are not separate results. |
| A hand-written `.astro` file per service | Copies of the same markup drift apart; a fix would need an edit in each. |
| Markdown content collection | The pages are structured blocks (steps, before/after rows, prices), not prose; typed TypeScript data catches a missing field in both languages at build time, like the rest of the site's texts. |

## Consequences

- A new service is one data file plus one line in `src/i18n/services/model/list.ts`; the route, sitemap entry, footer link
  and JSON-LD follow.
- `npm run check:pages` checks every built page's SEO basics, so a broken canonical or a missing `hreflang` pair
  fails CI.
- The home page JSON-LD moved from `Base.astro` to `src/seo/home-graph.ts`; the output stayed the same.
