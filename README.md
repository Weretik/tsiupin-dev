# tsiupin.dev

Business-card site of Vitaliy Tsiupin: business systems and AI automation for small and medium businesses in Ukraine.

- Static site on [Astro](https://astro.build), no backend.
- Languages: Ukrainian at `/` (default), English at `/en/`.
- Themes: system (default), light, dark; the choice is kept in `localStorage`.
- Hosting: Cloudflare Workers, static assets only (free). See [docs/deploy.md](docs/deploy.md).

## Commands

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static files in dist/
npm run preview   # serve dist/ locally
```

## Where things are

| Path | What |
| --- | --- |
| `src/i18n/uk.ts`, `src/i18n/en.ts` | All texts, one file per language, same shape (`src/i18n/types.ts`) |
| `src/data/contacts.ts` | Phone, Telegram, e-mail, LinkedIn |
| `src/components/sections/` | Page sections in page order |
| `src/components/layout/` | Header, theme switch, footer |
| `src/styles/global.css` | Colours for both themes and shared styles |
| `public/` | Photo, favicon, Open Graph image, robots.txt |
| `wrangler.jsonc` | Cloudflare config: static files from `dist/` only |

To change a text, edit it in both language files.
