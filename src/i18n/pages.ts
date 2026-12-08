// Addresses of the site's pages in every language. Ukrainian is the default language and has no prefix.

/** Site languages in switcher order; the first one is the default (no URL prefix). */
export const langs = ['uk', 'en', 'ru'] as const;
export type Lang = (typeof langs)[number];

/** Inner pages of the main menu, in menu order after «Послуги»; the URL is /<key>/, /en/<key>/ and /ru/<key>/. */
export const pageKeys = ['cases', 'prices', 'about', 'contact'] as const;
export type PageKey = (typeof pageKeys)[number];

export const homePath = (lang: Lang): string => (lang === 'uk' ? '/' : `/${lang}/`);

/** Every inner page: the services hub (/services/, reached from the «Послуги» menu) and the menu pages. */
export const innerKeys = ['services', ...pageKeys] as const;
export type InnerKey = (typeof innerKeys)[number];

export const pagePath = (lang: Lang, key: InnerKey): string => `${homePath(lang)}${key}/`;

/** Path of one page in every language, built from a function of the language. */
export type LangPaths = Record<Lang, string>;
export const langPaths = (path: (lang: Lang) => string): LangPaths =>
  Object.fromEntries(langs.map((l) => [l, path(l)])) as LangPaths;

/** Language tags for hreflang and Open Graph, the switcher label and the language's own name. */
export const locales: Record<Lang, { hreflang: string; og: string; label: string; name: string }> = {
  uk: { hreflang: 'uk', og: 'uk_UA', label: 'UA', name: 'Українська' },
  en: { hreflang: 'en', og: 'en_US', label: 'EN', name: 'English' },
  ru: { hreflang: 'ru', og: 'ru_UA', label: 'RU', name: 'Русский' },
};
