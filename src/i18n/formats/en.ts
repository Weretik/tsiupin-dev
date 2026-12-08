// /formats in English: prices in US dollars.
import type { FormatsContent } from './types';

export const formatsEn: FormatsContent = {
  meta: {
    title: 'Work formats and prices · Vitaliy Tsiupin',
    description: 'How we can work together: a call, an audit, a fixed-price project, hourly work and monthly support. Prices in US dollars.',
  },
  back: 'Home',
  title: 'Work formats and prices',
  lead: 'Choose how you want to work: a one-off audit, a fixed-price project, hourly work or monthly support. All prices are in US dollars.',
  updated: 'Prices as of December 2026.',
  formats: [
    {
      name: 'Call',
      price: '$0',
      unit: '30 minutes',
      for: 'Find out whether your process is worth automating and where to start.',
      includes: ['30-minute online call', 'A look at one process', 'An honest answer on whether automation will pay off'],
      terms: ['Book via Telegram; the call happens within 1–2 working days'],
    },
    {
      name: 'Process audit',
      price: '$120',
      unit: 'fixed',
      for: 'Get a plan: what to automate, what it costs and how many months it takes to pay off.',
      includes: ['2 one-hour meetings with you and the people who do the work', 'A written plan: hours freed up, cost, timeline, payback in months', '3–5 concrete tasks to automate, most profitable first'],
      terms: ['Plan in 5 working days', 'If you order the implementation, the $120 is credited to its price'],
    },
    {
      name: 'Turnkey project',
      price: 'from $600',
      unit: 'fixed price per stage',
      for: 'Automate a specific process or build a system, a website or an AI feature.',
      includes: ['Requirements, development, tests and launch', 'First working version in 3–5 working days', 'Training for your team and a written guide', '30 days of free bug fixes after each stage is delivered'],
      terms: ['A stage takes 1–3 weeks', 'The price is fixed before the stage starts and does not change unless the scope does'],
    },
    {
      name: 'Hourly',
      price: '$30',
      unit: 'per development hour',
      for: 'Improvements to an existing system, integrations, tasks without a clear scope.',
      includes: ['Development, integrations, fixes: $30/h', 'Consulting, architecture, code review: $40/h', 'Weekly report on hours and work done'],
      terms: ['Minimum 1 hour, billed in 30-minute steps', 'Prepaid 10-hour pack: $280 instead of $300'],
    },
  ],
  plans: {
    title: 'Subscription: monthly support',
    lead: 'For systems that already run: I monitor, fix and improve them, and once a month you get a report on what was done.',
    cols: ['Hours per month', 'Response', 'Beyond the plan', 'Price'],
    rows: [
      { name: 'Basic', price: '$150/mo', hours: 'up to 5 hours', reply: 'within 1 working day', extra: '$30/h' },
      { name: 'Standard', price: '$400/mo', hours: 'up to 15 hours', reply: 'the same working day', extra: '$28/h' },
      { name: 'Growth', price: '$800/mo', hours: 'up to 32 hours', reply: 'the same working day', extra: '$25/h' },
    ],
    note: 'Every plan includes system monitoring, bug fixes, dependency updates and a monthly report. Unused hours carry over to the next month only. You can stop the subscription from the next month.',
  },
  list: {
    title: 'Full price list',
    lead: 'Prices for typical tasks. I fix the exact amount after the call or the audit, once the scope is clear; "from" means the smallest typical scope.',
    groups: [
      {
        title: 'AI in business processes',
        rows: [
          ['First automation of one process', 'from $600'],
          ['AI bot or assistant for a website or Telegram', '$500–1,000'],
          ['AI feature in an existing system: reading documents, classification, product descriptions and SEO texts', '$1,000–2,500'],
          ['Orders from a message or a voice note: AI drafts, a manager confirms', 'from $1,500'],
          ['Answers from company documents with a link to the source', 'from $1,500'],
          ['MCP server: your system in Claude or ChatGPT, people work with data through chat', 'from $1,200'],
          ['Interactive screens in chat: previews, confirm buttons (on top of an MCP server)', 'from $800'],
          ['AI quality and safety: answer tests, prompt injection protection, cost control', 'from $600'],
        ],
      },
      {
        title: 'Systems, websites, apps',
        rows: [
          ['CRM or admin panel for your process, 1–2 modules', '$3,000–6,000'],
          ['Business system: orders, warehouse, production, access rights; in stages', 'from $10,000'],
          ['Catalog website or online store with technical SEO', '$2,000–4,000'],
          ['React Native mobile app for your system', 'from $4,000'],
          ['Integration: Google Sheets, Telegram bot, bank statements (one)', 'from $400'],
          ['Cloud deployment and automatic CI/CD', 'from $300'],
          ['Backend and API (.NET, PostgreSQL), improvements to an existing system', '$30/h'],
        ],
      },
      {
        title: 'Analysis and consulting',
        rows: [
          ['Call, 30 minutes', '$0'],
          ['Process audit with a plan and payback', '$120'],
          ['Requirements with the owner and managers, solution design', '$40/h'],
          ['AI feature design: model, approach, monthly cost', 'from $300'],
          ['Architecture audit of a system with a report and a fix plan', 'from $600'],
          ['Architecture consulting or code review', '$40/h'],
        ],
      },
    ],
  },
  services: 'Service details with case studies',
  payment: {
    title: 'How payment works',
    items: [
      'Audit: 100% before the start.',
      'Project: 50% before a stage, 50% after it is delivered. The next stage starts once the previous one is paid.',
      'Hourly: a prepaid pack of hours or a weekly invoice for actual hours.',
      'Subscription: monthly in advance, by the 5th.',
      'The payment method and currency are agreed before the start.',
    ],
  },
  notIncluded: {
    title: 'Paid separately',
    items: [
      'Server, domain, paid services and licenses: you pay the provider directly, usually $15–100 a month for a small business.',
      'AI model usage (OpenAI, Anthropic, Google): pay as you go, on your own account, so you see every dollar.',
    ],
  },
  cta: 'Discuss in Telegram',
};
