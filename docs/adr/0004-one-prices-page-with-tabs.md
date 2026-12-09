# ADR-0004: One public prices page with tabs instead of /prices and the hidden /formats

**Status:** accepted · **Date:** 2026-12-09

## Context

Prices were spread over several places: the short `/prices` page (service prices, a format chooser, the audit offer),
the hidden `/formats` page (`noindex`, no site menu, about 14 phone screens with six format cards, the subscription,
the full price list and payment terms), the «where to start» block on the home page and the price block of each
service page. A client who clicked «Ціни» did not see what is included or how to pay, and every price change had to
be made in up to five places in three languages. The owner chose one open page, but not one long page: details must
switch, and the client must see what costs what without clicking.

## Decision

- `/prices/` (and `/en/prices/`, `/ru/prices/`) is the one prices page, in the menu and the sitemap.
- It opens with a summary that needs no clicks: every service with its «від» price and «payable in blocks from 8 000»,
  plus chips with the key prices (call, audit, start, hour) that link to their cards.
- Details sit in four tabs: where to start (three situations, each showing its format cards with «included / not
  included»), price list (sub-tabs: services, then each direction), how we work, payment.
- Every panel stays in the HTML; a script only shows one panel at a time (accessible tabs with arrow keys). Search
  engines read the whole page; without JavaScript all panels show one after another.
- Each tab, situation and format card has an anchor (`#list`, `#task`, `#blocks`); opening it selects every tab on the
  way. Old `/formats` links redirect with 301 to the prices page through `public/_redirects` (static, free).
- The home page drops its «where to start» block and shows the key prices as chips on the first screen.

## Options considered

| Option | Why not |
| --- | --- |
| Keep `/formats` hidden and give it the site menu | Two price pages to keep in sync; the full price list stays invisible to search. |
| One long page without tabs | The owner rejected it: on a phone the client scrolls 14+ screens before payment terms. |
| Load tab contents on click | Search engines would not see the hidden text, and the static site has no server. |

## Consequences

- The full price list is public and indexable.
- `formats/<lang>.ts` keeps all format texts; `src/components/prices/` renders them. `FormatsPage`, `FormatChooser`,
  `FormatProcess`, `StartPrices` and `Offer` are removed.
- The free call has one name everywhere: «Безкоштовна розмова, 30 хв».
