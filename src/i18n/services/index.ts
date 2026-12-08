import type { ServiceContent, ServiceSlug } from './types';
import { aiAutomation } from './ai-automation';
import { oneCIntegration } from './one-c-integration';
import { catalogSite } from './catalog-site';

type Lang = 'uk' | 'en';

/** Service pages in menu order. Adding a service: a data file and one line here. */
const all = [aiAutomation, oneCIntegration, catalogSite];

export const servicesFor = (lang: Lang): ServiceContent[] => all.map((s) => s[lang]);

export const serviceFor = (lang: Lang, slug: ServiceSlug): ServiceContent => {
  const found = all.find((s) => s[lang].slug === slug);
  if (!found) throw new Error(`Unknown service ${slug}`);
  return found[lang];
};

/** Address of a service page, with the language prefix. */
export const servicePath = (lang: Lang, slug: ServiceSlug): string => `${lang === 'uk' ? '' : '/en'}/services/${slug}/`;
