import type { ServiceContent } from '../../model/types';

// Figures are the Brevi and Class Kedr cases on the home page; prices match /formats («CRM або адмінка під ваш процес»).
export const en: ServiceContent = {
  slug: 'crm-system',
  meta: {
    title: 'Custom accounting system and CRM for manufacturers',
    description:
      'A custom accounting system and CRM for your process: orders, clients, stock, production, prices and quotes. A workwear maker left Google Sheets. In blocks from $200.',
  },
  name: 'Accounting system and CRM',
  serviceType: 'Custom accounting system and CRM development',
  audience: 'For businesses that run on spreadsheets, Excel or outdated software',
  h1: 'A custom accounting system and CRM: orders, stock and production in one place',
  lead: 'I bring your company’s processes into one system: data is entered once, prices and documents follow one set of rules, and the owner sees everything without calling managers.',
  problem: {
    title: 'When spreadsheets are no longer enough',
    items: [
      'Orders, clients and stock are spread across spreadsheets, and the numbers never match.',
      'The owner cannot see orders, stock or who does what without calling a manager.',
      'The old software is slow, and moving off it feels risky: “everything will break”.',
      'Field managers cannot quickly give a client a price and place an order.',
    ],
  },
  how: {
    title: 'How I build an accounting system and CRM',
    steps: [
      ['I go through the process with the owner and the team', 'We automate what really hurts, not everything at once.'],
      ['Orders, clients, stock and production', 'All data in one place, with access rights for every role.'],
      ['The system prices and builds quotes and documents', 'One set of rules for every manager; integrations with the bank and Telegram.'],
      ['We move step by step', 'The old software keeps working until the new part is proven on your data. Field managers get a mobile app.'],
    ],
  },
  cases: {
    title: 'Cases: Brevi and Class Kedr',
    items: [
      {
        company: 'Brevi',
        title: 'From Google Sheets to its own system with AI',
        text: 'The first working version in about 2 months.',
        rows: [
          ['Quote, invoice and workshop task separately: 4 hours', 'one action, 5–10 minutes'],
          ['Orders with the same team of 2 managers', '≈ +20 %'],
        ],
      },
      {
        company: 'Class Kedr',
        title: 'A new platform in place of outdated software',
        text: 'A website, an admin panel and a mobile app for field managers.',
        rows: [['Outdated desktop software', '3 directors and 5–7 managers work in it daily']],
      },
    ],
  },
  price: {
    title: 'How much a custom CRM costs',
    from: 'from $3,000',
    amount: 3000,
    currency: 'USD',
    note: 'A CRM or admin panel for your process, 1–2 modules. A larger accounting system is built in weekly blocks, each priced before it starts.',
    start: 'You can pay in blocks from $200',
    includes: [
      'Requirements, development, tests and launch',
      'Roles and access rights for the team',
      'Training for your team and a guide',
      '30 days of free bug fixes after each block',
    ],
  },
  faq: {
    title: 'Questions about an accounting system and CRM',
    items: [
      ['Why not an off-the-shelf CRM?', 'An off-the-shelf CRM fits a standard process. If your prices, quotes or production work your own way, a system built around the process saves more time.'],
      ['How long will it take?', 'The first working version for a workwear manufacturer took about 2 months. The first automation of one process takes 3–5 working days.'],
      ['What if you disappear?', 'The code, access and documentation belong to you. Another developer can support the system.'],
      ['Will there be a mobile app?', 'If field managers need one. At Class Kedr they give prices and place orders right on site.'],
    ],
  },
  cta: {
    title: 'Tell me where you keep your records now',
    lead: 'The first 30-minute call is free: I tell you which part of the system to start with.',
  },
};
