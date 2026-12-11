import type { CaseId, Pair } from '../../types';

/** Slugs of the service pages: the URL is /services/<slug>/ in every language. */
export type ServiceSlug = 'ai-automation' | 'crm-system' | 'catalog-site' | 'process-audit';

/** A case on a service page. `case` is the `id` of a case on the cases page: its company, link and screenshots come from there. */
export interface ServiceCase {
  case: CaseId;
  title: string;
  text: string;
  /** Before → after rows written for this service; only real figures. */
  rows: Pair[];
}

/** Texts of one service page in one language. */
export interface ServiceContent {
  slug: ServiceSlug;
  meta: { title: string; description: string };
  /** Short name for breadcrumbs, the footer and links between services. */
  name: string;
  /** Service type for JSON-LD. */
  serviceType: string;
  audience: string;
  h1: string;
  lead: string;
  problem: { title: string; items: string[] };
  how: { title: string; steps: Pair[] };
  cases: { title: string; items: ServiceCase[] };
  price: {
    title: string;
    /** Shown text, for example «від 25 000 грн». */
    from: string;
    /** Minimum price for JSON-LD, in `currency`. */
    amount: number;
    currency: 'UAH' | 'USD';
    note: string;
    /** Optional cheaper way to start, shown under the price, for example «Почати можна від 8 000 грн». */
    start?: string;
    includes: string[];
  };
  faq: { title: string; items: Pair[] };
  cta: { title: string; lead: string };
}

/** Shared words of the service page template in one language. */
export interface ServiceLabels {
  home: string;
  /** Name of the breadcrumb trail for screen readers. */
  crumbs: string;
  services: string;
  contact: string;
  demo: string;
  visit: string;
  others: string;
  allPrices: string;
}
