// Address of a page's Open Graph image: public/og/<lang>-<page>.jpg, made by scripts/og-images.mjs (same naming rule).
import type { Lang } from '../i18n/pages';

/** `/` → uk-home, `/en/services/crm-system/` → en-services-crm-system. */
export const ogImageName = (lang: Lang, path: string): string => {
  const parts = path.split('/').filter(Boolean);
  const rest = lang === 'uk' ? parts : parts.slice(1);
  return `${lang}-${rest.join('-') || 'home'}`;
};

export const ogImagePath = (lang: Lang, path: string): string => `/og/${ogImageName(lang, path)}.jpg`;
