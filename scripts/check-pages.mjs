// SEO check of the built site: run after `npm run build`. Exits with code 1 and a list of problems when an indexable
// page breaks the rules in docs/features/site-structure.md (Checks). No dependencies: plain Node and regular expressions
// over the HTML that Astro writes.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const site = 'https://tsiupin.dev';
// Every public page that must be built and listed in the sitemap (Ukrainian paths; English and Russian get /en, /ru).
const requiredPaths = [
  '/',
  '/services/',
  '/services/ai-automation/',
  '/services/crm-system/',
  '/services/catalog-site/',
  '/services/process-audit/',
  '/cases/',
  '/prices/',
  '/about/',
  '/contact/',
];
const problems = [];
/** Title and description of each indexable page, to catch two pages competing for one snippet. */
const seen = { title: new Map(), description: new Map() };

const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith('.html') ? [full] : [];
  });

/** URL path of a built file: dist/en/index.html -> /en/, dist/services/x/index.html -> /services/x/. */
const pathOf = (file) => {
  const rel = relative(dist, file).split(sep).join('/');
  return '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '/');
};

/** True when an internal path resolves to a built file. */
const exists = (path) => {
  const clean = decodeURI(path.split('#')[0].split('?')[0]);
  if (clean === '' ) return true;
  const target = join(dist, clean);
  return existsSync(join(target, 'index.html')) || (existsSync(target) && statSync(target).isFile()) || existsSync(`${target.replace(/\/$/, '')}.html`);
};

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];

for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8');
  const path = pathOf(file);
  const fail = (msg) => problems.push(`${path}: ${msg}`);

  for (const tag of html.match(/<a\s[^>]*href="\/[^"]*"/g) ?? []) {
    const href = attr(tag, 'href');
    if (href && !href.startsWith('//') && !exists(href)) fail(`link to a missing page ${href}`);
  }

  if (/<meta name="robots" content="noindex"/.test(html)) continue;

  const lang = html.match(/<html lang="([^"]+)"/)?.[1];
  const expected = path.startsWith('/en/') ? 'en' : path.startsWith('/ru/') ? 'ru' : 'uk';
  if (lang !== expected) fail(`<html lang="${lang}">, expected ${expected}`);

  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) fail(`${h1} <h1> elements, expected 1`);
  // Lengths are heuristics for a readable search snippet, not Google limits; entities count as one character.
  const text = (s) => s.replace(/&[^;]+;/g, '_');
  const title = text(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  if (title.length < 10 || title.length > 65) fail(`title is ${title.length} characters, expected 10–65`);
  const description = text(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  if (description.length < 70 || description.length > 165) fail(`description is ${description.length} characters, expected 70–165`);
  for (const [kind, value] of [['title', title], ['description', description]]) {
    if (seen[kind].has(value)) fail(`same ${kind} as ${seen[kind].get(value)}`);
    else seen[kind].set(value, path);
  }

  const og = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1];
  if (!og || !og.startsWith(site) || !exists(og.slice(site.length))) fail(`og:image ${og} is not a built file`);

  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (canonical !== site + path) fail(`canonical ${canonical} is not ${site + path}`);

  for (const lang of ['uk', 'en', 'ru', 'x-default']) {
    const href = html.match(new RegExp(`<link rel="alternate" hreflang="${lang}" href="([^"]*)"`))?.[1];
    if (!href) fail(`no hreflang ${lang}`);
    else if (!href.startsWith(site) || !exists(href.slice(site.length))) fail(`hreflang ${lang} points to a missing page ${href}`);
  }

  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  if (!ld) fail('no JSON-LD');
  else {
    try {
      const types = JSON.parse(ld)['@graph'].map((n) => n['@type']);
      if (/\/services\/[^/]+\/$/.test(path)) {
        for (const type of ['Service', 'BreadcrumbList', 'FAQPage', 'Person']) if (!types.includes(type)) fail(`JSON-LD has no ${type}`);
      }
    } catch (e) {
      fail(`JSON-LD does not parse: ${e.message}`);
    }
  }
}

const sitemaps = readdirSync(dist).filter((n) => /^sitemap-\d+\.xml$/.test(n));
const sitemap = sitemaps.map((n) => readFileSync(join(dist, n), 'utf8')).join('\n');
for (const path of requiredPaths.flatMap((p) => [p, `/en${p}`, `/ru${p}`])) {
  if (!sitemap.includes(`<loc>${site}${path}</loc>`)) problems.push(`sitemap: ${path} is missing`);
}
if (sitemap.includes('/formats')) problems.push('sitemap: /formats is listed, but it now redirects to /prices');

if (problems.length > 0) {
  console.error(`check-pages: ${problems.length} problem(s)\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('check-pages: all indexable pages pass');
