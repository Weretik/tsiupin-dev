# Site structure, menu and service pages

**Status:** implemented. Ukrainian pages have no prefix (default); English pages live under `/en/`, Russian under
`/ru/` ([ADR-0003](../adr/0003-russian-version.md)).

## Why

The site started as one long page. A client searches for a task («автоматизація бізнес-процесів з ШІ», «система
обліку на замовлення», «сайт-каталог для виробника»), and Google ranks a page about one task above a section of a long
page. So each service level has its own landing page, the supporting content (cases, prices, about, contact) has its
own page, and one main menu connects them ([ADR-0001](../adr/0001-service-landing-pages.md),
[ADR-0002](../adr/0002-multipage-site-with-main-menu.md)).

## Pages

| Page | Path | Target query (uk) | Content |
| --- | --- | --- | --- |
| Home | `/` | автоматизація бізнесу, Віталій Цюпін | Hero with the proof numbers, problems by direction, services, short cases, FAQ, contact |
| AI automation | `/services/ai-automation/` | автоматизація бізнес-процесів з ШІ | Brevi: 4 h → 5–10 min, ≈ +20 % orders |
| Accounting system and CRM | `/services/crm-system/` | система обліку і CRM на замовлення | Brevi in 2 months; Class Kedr platform |
| SEO catalog site | `/services/catalog-site/` | сайт-каталог для виробника, швидкий сайт з SEO | Kedr 85 → 417 pages, PageSpeed 100; Brevi 81 / 83 → 100 |
| Process audit | `/services/process-audit/` | аудит бізнес-процесів | 5 000 грн, plan in 5 working days |
| Services hub | `/services/` | послуги з автоматизації бізнесу | The four services with a short summary and price «від» each |
| Cases | `/cases/` | кейси автоматизації бізнесу | Jump list with each case's main result, then four cases (Brevi system, Brevi site, Class Kedr site, Class Kedr admin): a result-first title, the results, a contact button, before and what was done, 3–4 screenshots (viewer with previous / next and captions), the client quote where there is one and a folded technical line |
| Prices | `/prices/` | ціни на автоматизацію | A summary without clicks (price «від» of each service, key prices), then tabs: where to start (3 situations with format cards), price list, how we work, payment |
| About | `/about/` | розробник бізнес-систем | About me, how we work, why it is simpler |
| Contact | `/contact/` | — | Telegram, phone, e-mail, profiles |

`/formats` (the old hidden page with formats) redirects to `/prices/` in every language (`public/_redirects`, 301), so old links sent to clients keep working. The tabs keep every panel in the HTML for search engines; each tab, situation and format card has an anchor (`#list`, `#task`, `#blocks`) that opens it.

## Requirements

| ID | Requirement |
| --- | --- |
| R-01 | Every number that was on the one-page site stays on the site (checked by comparing the built text before and after). |
| R-02 | Every page exists in Ukrainian, English and Russian at the same path; the language dropdown in the header and the links in the footer lead to the same page in another language. |
| R-03 | The main menu on every page: «Послуги» (a dropdown with the four service pages), «Кейси», «Ціни», «Про мене», «Контакти»; the current page is marked with `aria-current="page"`. |
| R-04 | Below 960px the menu opens from a menu button; it works without JavaScript (native `<details>`). |
| R-05 | A service page: H1 for the query, the problem, the steps, a case with real numbers, the price «від», questions, a contact button. |
| R-06 | Only real figures: case numbers come from the cases (`src/i18n/content/*.ts`), each confirmed by the client or taken from the code and its documentation; an estimate is marked as one; prices come from the owner and match the prices page. |
| R-07 | Each indexable page has its own title, description, canonical, `hreflang` `uk` / `en` / `ru` / `x-default`, one H1 and JSON-LD: service pages `Service` with the minimum price, `BreadcrumbList`, `FAQPage`; inner pages `WebPage` / `AboutPage` / `ContactPage` with `BreadcrumbList`; every page `Person`. |
| R-08 | All public pages are in the sitemap with `hreflang`. |
| R-09 | The footer on every page lists the service pages and the inner pages. |
| R-10 | Search title 10–65 characters and description 70–165 characters on every indexable page, each unique across the site; the title leads with the query words, the name goes last. |
| R-11 | Every service has crawlable links from the menu, the footer, the services hub, the prices page and the cases it uses («Послуги в цьому кейсі»); its breadcrumb goes Home → Services hub → service. |
| R-12 | The home page JSON-LD lists the four services in `hasOfferCatalog`; the hub has an `ItemList` of them; sitemap entries carry `lastmod` (the build date, since every deploy follows a content merge). The `Person` node lists the name in all three spellings (`alternateName`). |
| R-13 | Every indexable page has its own Open Graph image (`public/og/v2/<lang>-<page>.jpg`, 1200×630) with its H1 in its language; hidden pages use the home card. The version folder changes with every new card set, so messengers fetch the new cards. |

## Structure

```text
src/
├── i18n/
│   ├── content/               # uk.ts, en.ts, ru.ts: texts of the home and inner pages, menu labels; index.ts
│   ├── formats/               # texts of the prices page (formats, price list, payment): types.ts, one file per language, index.ts
│   ├── pages.ts               # languages, page keys and paths in every language
│   ├── page-meta.ts           # search title and description of the inner pages
│   └── services/
│       ├── model/             # types.ts (shapes), labels.ts (template words), list.ts (order, lookup, paths)
│       └── texts/<service>/   # uk.ts, en.ts, ru.ts and index.ts of one service
├── seo/                       # person.ts, home-graph.ts, service-graph.ts, page-graph.ts: JSON-LD per page kind
├── components/
│   ├── layout/                # PageShell (head, header, main, footer), Header, NavMenu, Footer, ThemeSwitch, LangSwitch
│   ├── pages/                 # HomePage, InnerPage (services hub, cases, prices, about, contact)
│   ├── prices/                # PricesTabs (summary, tabs, tab script), PriceStart, FormatCard, PricePlans, PriceList, PriceTerms
│   ├── sections/home/         # Hero, Pain, Services, CasesTeaser: home page only
│   ├── sections/blocks/       # Cases, How, About, Faq, Contact: used on several pages
│   ├── sections/cases/        # CaseCard, CasesToc, CaseViewer: parts of the Cases block
│   └── service/               # ServicePage template and its sections
└── pages/
    ├── index.astro, en/index.astro
    ├── [...service].astro     # every service page in every language
    ├── [...page].astro        # every inner page in every language
    └── en/, ru/ (index), 404.astro
scripts/check-pages.mjs        # SEO check of the built site (see Checks)
```

- Two rest routes build all service and inner pages of every language from `servicesFor` and `pageKeys`, so a new
  page needs data, not a new route file.
- A section that is the main block of its own page (`Cases`, `About`, `Contact`) takes `h1` and then renders its
  title as the page's H1.
- Cases have a stable `id` (`brevi-site`, `brevi-erp`, `kedr-site`, `kedr-admin`): it is the anchor `#case-<id>`
  on the cases page, and a service page names the case by it. A case on a service page takes the company, link and
  screenshots from the case with that id; the before/after rows are written for the service.
- Case screenshots are invented demo data only: `public/cases/<file>.webp` (1440×810) and `<file>-sm.webp` (480×270).
  A phone screenshot is placed on a 16:9 backdrop, so every tile has the same shape. A service page shows the first 3.
- `NavMenu` renders the same items twice: as a bar with a dropdown on wide screens and as a list in the mobile panel.
  One small script closes open menus on an outside click, Escape or a followed link.

## Checks

`npm run check:pages` runs after `npm run build` (locally and in CI) and fails when an indexable page has no or
several H1, no title or description, a canonical that is not its own address, a missing `hreflang` alternate, a wrong `<html lang>`, broken
JSON-LD, a title or description outside the length range or repeated on another page (R-10), an `og:image` that is not a
built file (R-13), or an internal link to a file that does not exist,
or when a required page (the services hub included) is missing from the sitemap.

## Decisions

- **Latin slugs, same in every language** (`/services/catalog-site/`): short and easy to pair with `hreflang`. The query
  words go to the title, H1 and text.
- **One currency per language:** every price on Ukrainian and Russian pages (including the prices page) is in hryvnias,
  every price on English pages in US dollars, at about 40 грн per dollar; the service pages and the prices page match.
- **Text dictionaries are the one size exception.** `content/<lang>.ts` are static dictionaries of about 250
  lines: one language's texts in one place, nothing to split by responsibility. New page texts go to their
  own files (`page-meta.ts`, `services/texts/`) so the dictionaries do not grow.
- **The home page stays a summary**: it keeps the proof numbers and leads to the detailed pages instead of repeating
  them; the full cases, prices and about text live on their own pages.
- **A services hub at `/services/`** instead of a dropdown-only list: the breadcrumb of a service page needs a real
  parent page, and a hub page can rank for the general query «послуги з автоматизації бізнесу». It is the first item
  of the «Послуги» dropdown.
- **Open Graph images are files in the repository**, made by `npm run og:images` (Playwright renders each page's H1
  over the site's dark card) and committed. The build stays dependency-free and fast; after changing an H1 or adding a
  page, run `npm run build && npm run og:images && npm run build` and commit `public/og/` (a missing image fails
  `check:pages`).
- **CSS is inlined into each page** (`build.inlineStylesheets: 'always'`): about 20 KB, so the first paint waits for no
  stylesheet request.
- **Service tabs on the home page get their ARIA roles from the script.** In the HTML the panels are plain `<div>`
  blocks (all text readable without JavaScript); the script adds `role="tabpanel"` only when it shows the tab bar, so
  the accessibility tree never has a tab panel without its tab, and no `<article>` carries a role it cannot take.
