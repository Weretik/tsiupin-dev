import type { ServiceContent, ServiceSlug } from './types';
import { aiAutomation } from '../texts/ai-automation';
import { crmSystem } from '../texts/crm-system';
import { catalogSite } from '../texts/catalog-site';
import { processAudit } from '../texts/process-audit';
import { homePath, type Lang } from '../../pages';

/** Service pages in menu order. Adding a service: a data file and one line here. */
const all = [aiAutomation, crmSystem, catalogSite, processAudit];

export const servicesFor = (lang: Lang): ServiceContent[] => all.map((s) => s[lang]);

export const serviceFor = (lang: Lang, slug: ServiceSlug): ServiceContent => {
  const found = all.find((s) => s[lang].slug === slug);
  if (!found) throw new Error(`Unknown service ${slug}`);
  return found[lang];
};

/** Address of a service page, with the language prefix. */
export const servicePath = (lang: Lang, slug: ServiceSlug): string => `${homePath(lang)}services/${slug}/`;
