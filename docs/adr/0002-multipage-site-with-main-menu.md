# ADR-0002: A multi-page site with one main menu

**Status:** accepted · **Date:** 2026-12-08

## Context

After [ADR-0001](0001-service-landing-pages.md) the site had a long home page plus service pages that only links in
the text and the footer reached. The menu scrolled the home page, and below 960px it was hidden with no menu button.
The owner wants each service level on its own page, a better match to clients' search queries, and every number kept.

## Decision

The site becomes multi-page: four service pages, and the inner pages `/cases/`, `/prices/`, `/about/`, `/contact/`.
One main menu (`NavMenu`) is on every page: «Послуги» opens a dropdown with the service pages, the other items are
pages, and the current page is marked. On narrow screens the menu opens from a menu button built on native
`<details>`. The home page becomes a summary that links to the pages. All pages share one frame, `PageShell`.

## Options considered

| Option | Why not |
| --- | --- |
| Keep the long home page and add the two service pages to the menu | Mixed menu (some items open pages, some scroll), and cases and prices get no page of their own in search. |
| Service and case pages only; prices and about stay on the home page | Prices and about still scroll the home page, so the menu stays mixed. |
| A JavaScript menu component | Needs a client framework or more script; `<details>` works without JavaScript and keeps PageSpeed at 100. |

## Consequences

- More indexable pages (22 with both languages, the `/services/` hub added later), each with its own title, description and JSON-LD.
- `src/components/sections/` splits into `home/` and `blocks/`, `src/components/pages/` holds the page templates, and
  `src/i18n/pages.ts` owns every path, so links never spell paths by hand.
- `check:pages` lists every required page, so a page dropped from the build or the sitemap fails CI.
