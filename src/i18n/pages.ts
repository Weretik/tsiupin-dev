// Addresses of the site's pages in both languages. Ukrainian is the default language and has no prefix.

export type Lang = 'uk' | 'en';

/** Inner pages of the main menu, in menu order after «Послуги»; the URL is /<key>/ and /en/<key>/. */
export const pageKeys = ['cases', 'prices', 'about', 'contact'] as const;
export type PageKey = (typeof pageKeys)[number];

export const homePath = (lang: Lang): string => (lang === 'uk' ? '/' : '/en/');

/** Every inner page: the services hub (/services/, reached from the «Послуги» menu) and the menu pages. */
export const innerKeys = ['services', ...pageKeys] as const;
export type InnerKey = (typeof innerKeys)[number];

export const pagePath = (lang: Lang, key: InnerKey): string => `${homePath(lang)}${key}/`;

/** The same page in the other language: swaps the /en/ prefix. */
export const otherLangPath = (path: string): string => (path.startsWith('/en/') ? path.slice(3) : `/en${path}`);
