import type { ServiceContent } from '../../model/types';

// The audit offer from the home page (offer, how) and /formats; the case shows the Brevi result as an example.
export const en: ServiceContent = {
  slug: 'process-audit',
  meta: {
    title: 'Business process audit before automation and AI',
    description:
      'A $120 process audit: 2 meetings and a written plan in 5 working days with hours saved, cost, timeline and payback. The fee is credited to the project.',
  },
  name: 'Process audit',
  serviceType: 'Business process audit for automation',
  audience: 'For businesses that want automation but do not yet know what exactly or what it costs',
  h1: 'Business process audit: where AI and automation save time',
  lead: 'In 5 working days you get a written plan: which processes to automate first, how many hours it frees, what it costs and how many months it takes to pay off.',
  problem: {
    title: 'What people come to an audit with',
    items: [
      'You want AI but cannot tell where it will really pay off.',
      'Developers’ proposals cannot be compared: different scopes, timelines and prices.',
      'The team is busy with routine, but nobody has counted the hours it takes.',
      'You have a system or a website and do not know what to fix first.',
    ],
  },
  how: {
    title: 'How the process audit goes',
    steps: [
      ['Free 30-minute call', 'I name 2–3 processes worth automating first.'],
      ['2 one-hour meetings', 'With you and the people who do the work. We go through the processes on your documents.'],
      ['A written plan in 5 working days', '3–5 processes, hours saved per week, cost, timeline and payback in months, including server and AI costs.'],
      ['The decision is yours', 'You can build the plan with me or another developer. With me, the audit fee is credited to the project.'],
    ],
  },
  cases: {
    title: 'An example of an automation result: Brevi',
    items: [
      {
        company: 'Brevi',
        title: 'From Google Sheets to its own system with AI',
        text: 'These are the processes an audit looks for first: the ones that take the most hours.',
        rows: [
          ['Quote, invoice and workshop task separately: 4 hours', 'one action, 5–10 minutes'],
          ['Orders with the same team of 2 managers', '≈ +20 %'],
        ],
      },
    ],
  },
  price: {
    title: 'How much the process audit costs',
    from: '$120',
    amount: 120,
    currency: 'USD',
    note: 'A fixed price. Payment after the scope is agreed. Only the first 30-minute call is free.',
    includes: [
      '2 one-hour meetings with you and the team',
      'A written plan in 5 working days',
      'Hours saved, cost, timeline and payback in months',
      'The fee is credited to the project',
    ],
  },
  faq: {
    title: 'Questions about the audit',
    items: [
      ['What do you need from us?', '2 one-hour meetings with you and the people who do the work, and sample documents: invoices, quotes, spreadsheets.'],
      ['What if automation will not pay off?', 'Then the plan says so. You do not pay for AI where plain automation is enough.'],
      ['Can you audit an existing system or website?', 'Yes. You get a report with facts and a plan of what to fix first.'],
      ['Do you work with small businesses?', 'Yes, small and medium ones: manufacturing, wholesale, retail, services.'],
    ],
  },
  cta: {
    title: 'Book a free call',
    lead: 'In 30 minutes we will see whether you need an audit and which processes to start with.',
  },
};
