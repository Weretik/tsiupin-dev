# AI navigation: tsiupin.dev

Static business-card site (Astro). Read [README.md](README.md) first; deploy rules are in [docs/deploy.md](docs/deploy.md).

- Keep it static and free: no server rendering, no Worker script, no Workers Cache or KV.
- Every text lives in `src/i18n/uk.ts` and `src/i18n/en.ts` (service pages: `src/i18n/services/texts/<service>.ts`,
  both languages in one file); change both. Ukrainian is the default language.
- Features: [docs/features/](docs/features/site-structure.md); decisions: [docs/adr/](docs/adr/README.md). A new lasting
  decision gets an ADR in the same change.
- Only real numbers and facts about clients; never invent results or reviews.
- Check with `npm run build && npm run check:pages` before a pull request.
- Branches: `<type>/<short-kebab-description>` from `main` (feat, fix, docs, chore, ...). Commits and PR titles:
  Conventional Commits. No AI attribution lines in commits or pull requests.
