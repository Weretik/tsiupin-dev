# Service pages

**Status:** implemented. **Routes:** `/services/<slug>/` (Ukrainian, default) and `/en/services/<slug>/` (English).

## Why

The home page answers a search for the owner's name. A client searches for a task instead, for example
«інтеграція сайту з 1С». Google ranks a page that is about one task above a section of a long page, so each main
service gets its own landing page built for one search intent ([ADR-0001](../adr/0001-service-landing-pages.md)).

## Requirements

| ID | Requirement |
| --- | --- |
| R-01 | Three pages: AI business-process automation, website or CRM integration with 1C, fast SEO catalog site. |
| R-02 | Each page exists in Ukrainian and English with the same slug; Ukrainian is the default. |
| R-03 | Page order: H1 for the search query, the client's problem, how it is solved, a case with real numbers, the price «від», questions, a contact button. |
| R-04 | Only real figures: case numbers come from the home page cases (`src/i18n/*.ts`) or from the client systems' code; prices come from the owner and match `/formats`. |
| R-05 | Each page has its own title, description, canonical, `hreflang` `uk` / `en` / `x-default`, Open Graph, one H1 and JSON-LD: `Service` with an `Offer` (minimum price), `BreadcrumbList`, `FAQPage`, `Person`. |
| R-06 | The pages are in the sitemap with `hreflang`; the hidden `/formats` stays out of it. |
| R-07 | Internal links: the home services tabs, the site footer on every page, `/formats`, and the other two service pages link to each page. |
| R-08 | The site stays static: no new runtime JavaScript; screenshots are lazy WebP files with fixed sizes. |

## Target queries

| Page | Ukrainian query | English query |
| --- | --- | --- |
| `ai-automation` | автоматизація бізнес-процесів з ШІ, впровадження ШІ в бізнес | AI business process automation |
| `1c-integration` | інтеграція сайту з 1С, інтеграція CRM з 1С | 1C integration for a website or CRM |
| `catalog-site` | сайт-каталог для виробника, швидкий сайт з SEO | fast SEO catalog website |

## Structure

```text
src/
├── i18n/services/
│   ├── types.ts               # ServiceContent and ServiceLabels shapes
│   ├── labels.ts              # shared words of the template (breadcrumbs, buttons) in both languages
│   ├── ai-automation.ts       # one service: uk and en texts
│   ├── one-c-integration.ts
│   ├── catalog-site.ts
│   └── index.ts               # ordered list of services and lookup by language
├── seo/
│   ├── person.ts              # the owner as a JSON-LD Person, shared by every page
│   ├── home-graph.ts          # JSON-LD of the home page (moved out of Base.astro)
│   └── service-graph.ts       # JSON-LD of a service page
├── components/service/
│   ├── ServicePage.astro      # page template: layout, header, sections, footer
│   ├── ServiceHero.astro      # breadcrumbs, H1, lead, first button
│   ├── ServiceSteps.astro     # problem list and the steps of the solution
│   ├── ServiceCase.astro      # one case: rows before/after and screenshots
│   ├── ServicePrice.astro     # price «від», what it includes, contact button, links to the other services
│   └── ServiceFaq.astro       # questions as native <details>
└── pages/
    └── [...service].astro     # all service routes of both languages from the service list
scripts/
└── check-pages.mjs            # SEO check of the built site (see Checks)
```

- A case on a service page takes the company name, link and screenshots from the home page case (`cases.items`) by
  name, so a screenshot or an address changes in one place; the before/after rows are written for the service.
- `Base.astro` takes the page path and the JSON-LD graph as props; the home page passes its own graph from
  `src/seo/home-graph.ts`, so the layout holds no page data.
- One rest route builds `/services/<slug>/` and `/en/services/<slug>/` with `getStaticPaths`, so a new service needs
  no page file and no one-file route folders.
- `Header` and `Footer` take the address of the same page in the other language; on a service page the menu links go
  to the home page sections (`/#services`). The footer lists the three service pages on every page.

## Checks

`npm run check:pages` runs after `npm run build` (locally and in CI) and fails when an indexable page in `dist/` has
no or several H1, no title or description, a canonical that is not its own address, a missing `hreflang` pair, broken
JSON-LD, or an internal link to a file that does not exist. It also fails when a service page is missing from the
sitemap.

## Decisions

- **Latin slugs, same in both languages** (`/services/1c-integration/`): short, readable in any keyboard layout and
  easy to pair with `hreflang`. The query words go to the title, H1 and text, where they matter for ranking.
- **No new client script.** The FAQ is native `<details>`; screenshots open as plain links.
- **Prices in hryvnias on the Ukrainian page and dollars on the English one**, as on the home page; the numbers match
  `/formats`.
