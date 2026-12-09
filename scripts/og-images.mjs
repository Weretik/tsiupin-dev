// Renders one Open Graph image (1200×630 JPEG) per indexable page from the built site: the page's H1, the name and
// the photo, in the page's language. Run by hand after a text change, then commit public/og/:
//   npm run build && npm run og:images && npm run build
// Needs Playwright with Chromium (not a project dependency; `npx playwright install chromium` once).
import { readFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { chromium } from 'playwright';

const root = new URL('../', import.meta.url).pathname;
const dist = join(root, 'dist');
// Keep the folder in step with ogVersion in src/seo/og-image.ts.
const out = join(root, 'public/og/v2');
const fonts = join(root, 'node_modules/@fontsource-variable/manrope/files');
const b64 = (file) => readFileSync(file).toString('base64');
const font = (name) => `url(data:font/woff2;base64,${b64(join(fonts, `manrope-${name}-wght-normal.woff2`))})`;
const photo = `data:image/webp;base64,${b64(join(root, 'public/vitaliy-hero-bw-480.webp'))}`;

/** The image name for a page path, the same rule as `ogImageName` in src/seo/og-image.ts. */
const nameOf = (path) => {
  const [first, ...rest] = path.split('/').filter(Boolean);
  const lang = first === 'en' || first === 'ru' ? first : 'uk';
  const parts = lang === 'uk' ? [first, ...rest].filter(Boolean) : rest;
  return `${lang}-${parts.join('-') || 'home'}`;
};

const pages = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const full = join(dir, n);
    return statSync(full).isDirectory() ? pages(full) : n === 'index.html' ? [full] : [];
  });

// Keeps no-break spaces and joins number ranges (5–10), so a title never breaks inside them.
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0').replace(/(\d)–(\d)/g, '$1–\u2060$2').replace(/&amp;/g, '&').replace(/&#39;/g, '’').replace(/&quot;/g, '"').trim();

const card = (title, sign) => `<!doctype html><html><head><style>
@font-face { font-family: M; src: ${font('latin')}; unicode-range: U+0000-00FF, U+2000-206F, U+2190-21FF; }
@font-face { font-family: M; src: ${font('cyrillic')}; unicode-range: U+0400-045F, U+0490-0491, U+2116; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; font-family: M, sans-serif; color: #F1F5F9; display: flex; align-items: center; gap: 64px; padding: 0 80px;
  background: radial-gradient(900px 500px at 100% 100%, #0E2A5A 0%, rgba(14,42,90,0) 70%), #070B17; }
.t { flex: 1; } .bar { width: 120px; height: 6px; border-radius: 3px; background: #38BDF8; margin-bottom: 36px; }
h1 { font-size: ${title.length > 70 ? 46 : 56}px; line-height: 1.15; font-weight: 800; letter-spacing: -0.01em; }
p { margin-top: 32px; font-size: 26px; color: #94A3B8; } b { color: #38BDF8; }
img { width: 264px; height: 330px; object-fit: cover; border-radius: 20px; border: 2px solid #1E293B; }
</style></head><body><div class="t"><div class="bar"></div><h1>${title}</h1><p>${sign} · <b>tsiupin.dev</b></p></div><img src="${photo}"></body></html>`;

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
let count = 0;
for (const file of pages(dist)) {
  const html = readFileSync(file, 'utf8');
  if (/<meta name="robots" content="noindex"/.test(html)) continue;
  const path = '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
  const title = text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
  const sign = text(html.match(/<a class="logo"[^>]*>([\s\S]*?)<\/a>/)[1]);
  await page.setContent(card(title, sign), { waitUntil: 'load' });
  await page.screenshot({ path: join(out, `${nameOf(path)}.jpg`), type: 'jpeg', quality: 82 });
  count++;
}
await browser.close();
console.log(`og-images: ${count} images in public/og/v2/`);
