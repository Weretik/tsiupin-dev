import type { ServiceContent } from '../../model/types';

// Figures are the Brevi case on the home page (src/i18n/content/); prices match /formats and the home page.
export const en: ServiceContent = {
  slug: 'ai-automation',
  meta: {
    title: 'AI business process automation: invoices, quotes',
    description:
      'AI reads invoices and drafts quotes, a manager checks. At a workwear manufacturer the quote, invoice and workshop task take 5–10 minutes, not 4 hours. From $600.',
  },
  name: 'AI automation',
  serviceType: 'AI business process automation',
  audience: 'For manufacturers and trading companies',
  h1: 'AI business process automation: invoices, quotes and documents without manual entry',
  lead: 'AI reads documents and prepares drafts, the system prices by one set of rules, and a manager only checks and confirms.',
  problem: {
    title: 'Where the hours go now',
    items: [
      'Managers retype supplier invoices, delivery notes and orders from PDFs, e-mail and messengers.',
      'Quotes are priced by hand, each manager in their own way, and the client waits half a day for a price.',
      'The quote, the invoice and the workshop task are made separately, so the same data is entered three times.',
      'The team does not grow and cannot take more orders: all the time goes into paperwork.',
    ],
  },
  how: {
    title: 'How I automate processes with AI',
    steps: [
      ['I go through the process with the people who do it', 'I count how many hours a week it takes, and where AI pays off and where plain automation is enough.'],
      ['AI reads the documents', 'An invoice or delivery note in PDF becomes lines in the system. A manager sees the draft and confirms it.'],
      ['The system prices and builds the quote', 'One set of rules for every manager; one action gives the quote, the invoice and the workshop task.'],
      ['I test it on your documents before launch', 'I measure AI quality on real examples, and we count its running cost in advance.'],
    ],
  },
  cases: {
    title: 'Case: Brevi, a workwear manufacturer',
    items: [
      {
        company: 'Brevi',
        title: 'From Google Sheets to its own system with AI',
        text: 'The first working version in about 2 months. Managers and the workshop use the system every day.',
        rows: [
          ['Quote, invoice and workshop task separately: 4 hours', 'one action, 5–10 minutes'],
          ['Supplier invoices entered by hand', 'read by AI, checked by a manager'],
          ['Orders with the same team of 2 managers', '≈ +20 %'],
        ],
      },
    ],
  },
  price: {
    title: 'How much AI automation costs',
    from: 'from $600',
    amount: 600,
    currency: 'USD',
    note: 'Full automation of one process. You pay in weekly blocks from $200, each priced before it starts. You can start with one scenario in a week.',
    start: 'You can start from $200',
    includes: [
      'Requirements, development, tests and launch',
      'First working version in 3–5 working days',
      'Training for your team and a guide',
      '30 days of free bug fixes after each block',
    ],
  },
  faq: {
    title: 'Questions about AI automation',
    items: [
      ['Will the AI make data up?', 'AI prepares a draft and a person confirms it. We check quality on your real documents before launch.'],
      ['Which documents can be automated?', 'Supplier invoices and delivery notes, orders from e-mail or a messenger, quotes, product descriptions. We start with what takes the most hours.'],
      ['How much will the AI itself cost per month?', 'I calculate it before the start, on your volume of documents. Where AI does not pay off, I suggest plain automation.'],
      ['We already have accounting software or a CRM. Do we have to replace it?', 'No. Usually the new part connects to what already works.'],
    ],
  },
  cta: {
    title: 'Tell me which document takes the most time',
    lead: 'The first 30-minute call is free: I name 2–3 processes worth automating first.',
  },
};
