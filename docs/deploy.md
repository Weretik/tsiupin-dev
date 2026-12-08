# Deploy and domain

The site is plain static files. Cloudflare serves requests to static assets for free and without a limit,
so the project must stay static: no Worker script (`main`), no `run_worker_first`, no Workers Cache, no KV.
Any of those would make requests billable or subject to the free limit of 100,000 a day.

## Connect the repository (once)

1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Import a repository**.
2. Choose this GitHub repository. Production branch: `main`.
3. Build command: `npm run build`. Deploy command: `npx wrangler deploy` (default).
4. Save and deploy. Every push to `main` then deploys the site.

## Domain tsiupin.dev

1. Open the Worker `tsiupin-dev` → **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
2. Enter `tsiupin.dev`, then add `www.tsiupin.dev` the same way (or redirect it to `tsiupin.dev`).
   The domain is already a zone in the same Cloudflare account, so DNS records and the certificate are created automatically.

## E-mail vitaliy@tsiupin.dev (free)

1. Dashboard → `tsiupin.dev` → **Email** → **Email Routing** → **Get started**.
2. Add the destination address (your Gmail) and confirm it from the letter Cloudflare sends.
3. Create the custom address `vitaliy` → action **Send to an email** → your Gmail.
4. Let Cloudflare add the MX and SPF records it suggests.

Letters to vitaliy@tsiupin.dev then arrive in Gmail. Keep the catch-all rule disabled (drop), so only this address receives mail. Email Routing only receives mail; replies go from your Gmail address.

## GitHub repository page

The repository is public. Its About box and social preview are set by hand in GitHub (the API token cannot change them):

- About → Description: `Business-card site for business process automation and AI integration. Astro, TypeScript, Cloudflare Workers. PageSpeed 100.`
- About → Website: `https://tsiupin.dev`
- About → Topics: `astro`, `typescript`, `cloudflare-workers`, `static-site`, `portfolio`, `business-card`, `i18n`, `seo`, `ai-integration`, `business-automation`
- Settings → General → Social preview: upload `docs/images/social-preview.png` (1280×640).
