// Shape of the hidden /formats page texts (work formats and prices).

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
  meta: { title: string; description: string };
  back: string;
  title: string;
  lead: string;
  updated: string;
  /** «Where to start»: [situation, format to pick, anchor id of the card or section]. */
  choose: { title: string; rows: [string, string, string][] };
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
  /** Link text from the prices page to /formats. */
  more: string;
}
