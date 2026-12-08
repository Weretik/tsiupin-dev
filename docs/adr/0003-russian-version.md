# ADR-0003: A Russian version of the whole site

**Status:** accepted · **Date:** 2026-12-08

## Context

Many owners of manufacturing and trading companies in Ukraine search in Russian («автоматизация бизнес-процессов»,
«система учёта на заказ», «сайт-каталог для производителя»). The site had Ukrainian (default, no prefix) and English
(`/en/`). Without Russian pages these queries land on competitors. The owner asked for a Russian version with a
switcher between three languages.

## Decision

- Russian is a third language at `/ru/`, with every public page: home, the services hub, the four service pages,
  cases, prices, about, contact, and the hidden `/formats`.
- The languages are one list in `src/i18n/pages.ts` (`langs`, `locales`); paths come from `homePath`, `pagePath`,
  `servicePath` and `langPaths`, so no component spells a language by hand.
- Texts live in one file per language: `src/i18n/content/<lang>.ts`, `src/i18n/formats/<lang>.ts`,
  `src/i18n/services/texts/<service>/<lang>.ts`; `page-meta.ts` and `services/model/labels.ts` hold all languages.
- Russian pages use the same numbers and the same prices in hryvnias as the Ukrainian ones (one currency per
  language: UAH for uk and ru, USD for en), because the readers are clients in Ukraine.
- The header has a language dropdown (native `<details>`, works without JavaScript); the footer lists the other
  languages as plain links. Every page has `hreflang` `uk`, `en`, `ru` and `x-default` (Ukrainian); the sitemap lists
  all three.

## Options considered

| Option | Why not |
| --- | --- |
| Keep two languages | Russian queries of Ukrainian clients stay uncovered. |
| Automatic translation in the browser | Search engines do not index it, and texts are not checked. |
| Three buttons in the header instead of a dropdown | Does not fit next to the menu button on a 360px phone. |
| Prices in US dollars on Russian pages | The readers pay in hryvnias; one currency per market keeps the pages comparable to the Ukrainian ones. |

## Consequences

- 33 indexable pages (11 per language) instead of 22.
- Service texts moved from one file per service to a folder per service with one file per language, so no file grows
  past the size limit; `content/` and `formats/` follow the same rule.
- `check:pages` requires every page in all three languages, `hreflang ru`, and the right `<html lang>` per prefix.
- A new language is a new entry in `langs` and `locales` plus its text files; no route or component changes.
