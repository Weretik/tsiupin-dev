// Shape of the prices page texts (/prices): work formats, the price list and payment, shown in tabs.

export interface Format {
  /** Anchor id of the card, the same in every language. */
  id: string;
  name: string;
  price: string;
  /** How and when this format is paid, shown under the price. */
  pay: string;
  unit: string;
  for: string;
  includes: string[];
  /** What the format does not cover, so the client sees its limits. */
  excludes: string[];
  terms: string[];
}

export interface FormatsContent {
  updated: string;
  /** Key prices shown as chips under the H1 and on the home page. */
  key: string[];
  /** Labels of the page tabs. */
  tabs: { start: string; list: string; work: string; pay: string };
  /** «Where to start»: the client's situation and the format cards (by id) it shows; `plans` adds the subscription. */
  situations: Situation[];
  formats: Format[];
  /** Label of the «not included» list in each card. */
  excludesLabel: string;
  /** How the work goes, step by step: [step, what happens]. */
  process: { title: string; steps: [string, string][] };
  /** What the client provides. */
  fromYou: { title: string; items: string[] };
  plans: { title: string; lead: string; rows: { name: string; price: string; hours: string; reply: string; extra: string }[]; cols: [string, string, string, string]; note: string };
  /** The full price list by direction: [service, price]. */
  list: { title: string; lead: string; groups: { title: string; note?: string; rows: [string, string][] }[] };
  /** Heading of the links to the service landing pages. */
  services: string;
  payment: { title: string; items: string[] };
  notIncluded: { title: string; items: string[] };
  cta: string;
  /** Link text from the home page price strip to the prices page. */
  strip: string;
  /** Label of the price list tab with the services and their «from» prices. */
  servicesTab: string;
}

export interface Situation {
  /** Anchor id, the same in every language. */
  id: string;
  title: string;
  sub: string;
  formats: string[];
  plans?: boolean;
}
