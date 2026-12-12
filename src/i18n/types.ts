import type { ServiceSlug } from './services/model/types';
import type { Lang } from './pages';

export type Pair = [string, string];

/** The four portfolio cases: a site and a back-office system for each of the two companies. */
export type CaseId = 'brevi-site' | 'brevi-erp' | 'kedr-site' | 'kedr-admin';

export interface PageMeta { title: string; description: string }

export interface Content {
  lang: Lang;
  meta: { title: string; description: string };
  /** Main menu labels; `menu` names the menu and the mobile menu button. */
  nav: { services: string; allServices: string; cases: string; prices: string; about: string; contact: string; cta: string; menu: string };
  theme: { toDark: string; toLight: string };
  /** Name of the language switcher for screen readers. */
  langSwitch: { label: string };
  /** The owner's job title in JSON-LD. */
  person: { jobTitle: string };
  hero: {
    audience: string;
    title: string;
    proofLine: string;
    lead: string;
    ctaMain: string;
    ctaSecond: string;
    /** Short label of the phone call button in the mobile bar. */
    ctaCall: string;
    note: string;
    /** The hero card: the same work before and after the system, in plain words (the Brevi case). */
    compare: {
      label: string;
      before: { tag: string; time: string; items: string[] };
      after: { tag: string; time: string; items: string[] };
      caption: string;
    };
  };
  proof: { value: string; text: string }[];
  pain: {
    title: string;
    lead: string;
    cta: string;
    /** Problem groups; `page` is the service page that solves them. */
    groups: { title: string; page: ServiceSlug; items: [string, string][] }[];
    /** Plural forms for the item count: one, few, many. */
    count: [string, string, string];
    how: string;
  };
  services: {
    title: string;
    lead: string;
    /** `page` is the slug of the service landing page the block links to. */
    blocks: { tag: string; title: string; for: string; items: Pair[]; page?: ServiceSlug }[];
    /** Text of the link to a service page. */
    more: string;
  };
  /** A real client review: the quote, its author and a link to the original. `note` marks a translation. */
  review: { title: string; quote: string[]; short: string; more: string; author: string; role: string; note?: string; source: string; url: string };
  /** `short` is one sentence of the quote shown under the first screen; `more` links to the full review. */
  cases: {
    title: string;
    lead: string;
    items: {
      /** Stable id: the anchor `#case-<id>` on the cases page and the key service pages use to pick a case. */
      id: CaseId;
      tag: string;
      /** Company name as shown on the site. */
      name: 'Brevi' | 'Class Kedr';
      /** Company site; left out while the site at that address is not the one the case is about. */
      url?: string;
      /** Main result in a few words, for the jump list at the top of the cases page. */
      chip: string;
      title: string;
      text: string;
      /** The business problem before the work, in plain words. */
      before: string[];
      /** What the business got, not the technologies. */
      did: string[];
      /** Results: only real figures, confirmed by the owner or taken from the code and documentation. */
      rows: Pair[];
      /** Where a figure is missing or is an estimate, say so in words. */
      note?: string;
      /** One line for curious readers: what it is built with. */
      stack: string;
      /** Typical first-version time and starting price for a project like this, from the published prices. */
      typical: string;
      /** Show the one-line client review (review.short) inside this case. */
      quote?: boolean;
      /** Screenshots with invented demo data: file name in public/cases (without .webp) and its alt text. */
      shots: { file: string; alt: string }[];
    }[];
    /** Headings inside a full case card. */
    labels: { before: string; did: string; result: string; tech: string };
    visit: string;
    /** Link from the home page teaser to the cases page. */
    all: string;
    /** Heading of the links from a case to the service pages it shows. */
    services: string;
    /** Caption under the screenshots and the label of the viewer's close button. */
    demo: string;
    close: string;
    prev: string;
    next: string;
    /** Button under each case's results, and the label of the jump list. */
    cta: string;
    toc: string;
    /** Label before `typical` and the link to the prices page. */
    typical: string;
    prices: string;
  };
  offer: {
    tag: string;
    title: string;
    steps: string[];
    priceLabel: string;
    price: string;
    free: string;
    term: string;
    payment: string;
    payback: string;
    cta: string;
    prices: { title: string; rows: [string, string, string][] };
  };
  how: { title: string; steps: Pair[]; whyTitle: string; why: Pair[]; photoAlt: string };
  about: { title: string; photoAlt: string; role?: string; paragraphs: string[]; certificate: { name: string; short: string; check: string } };
  faq: { title: string; items: Pair[] };
  /** `hours`: when I reply, so a client does not wait for an answer outside them. */
  contact: { title: string; lead: string; hours: string; main: string; phone: string; profiles: string };
  footer: { line: string };
  notFound: { title: string; back: string };
}
