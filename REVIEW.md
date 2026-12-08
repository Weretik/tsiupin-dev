# Review rules: tsiupin-dev

Checklist for `/code-review` on every pull request. It lists what to check; the full rules and reasons are in [AGENTS.md](AGENTS.md). Report only real violations in the changed code, with the file and line.

- The site stays static and free: no server rendering, no Worker script, no Workers Cache or KV.
- Every text lives in one file per language (`src/i18n/content/`, `formats/`, `services/texts/<service>/`) and all three
  (uk, en, ru) change together; Ukrainian is the default language.
- Only real numbers and facts about clients; no invented results, reviews or testimonials.
- Each page keeps its title, description, canonical and language alternates; images have `alt` text and sizes.
- No secrets, tracking IDs that are not meant to be public, or e-mail addresses beyond the public contact one.
- No oversized files or dump folders (`utils`, `helpers`, `common`).
- `npm run build` and `npm run check:pages` pass; docs in `docs/` are updated when deploy or structure changes.
