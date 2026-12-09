// Address of a page's Open Graph image: public/og/<version>/<lang>-<page>.jpg, made by scripts/og-images.mjs (same naming
// rule). A new version folder gives new addresses, so Telegram, LinkedIn and Viber fetch the new cards instead of their
// cached ones; bump it in both files whenever the cards change (a new photo, a new design).
export const ogVersion = 'v2';
import type { Lang } from '../i18n/pages';

/** `/` → uk-home, `/en/services/crm-system/` → en-services-crm-system. */
export const ogImageName = (lang: Lang, path: string): string => {
  const parts = path.split('/').filter(Boolean);
  const rest = lang === 'uk' ? parts : parts.slice(1);
  return `${lang}-${rest.join('-') || 'home'}`;
};

/** The card shared by hidden pages and the site-wide structured data. */
export const ogDefaultPath = `/og/${ogVersion}/uk-home.jpg`;

export const ogImagePath = (lang: Lang, path: string): string => `/og/${ogVersion}/${ogImageName(lang, path)}.jpg`;
