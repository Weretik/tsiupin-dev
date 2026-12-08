import type { Content } from './types';

export const en: Content = {
  lang: 'en',
  meta: {
    title: 'Business process automation and AI integration — Vitaliy Tsiupin',
    description:
      'I automate manual work with systems and AI for manufacturers and trading companies: an offer, invoice and workshop task in 5–10 minutes instead of 4 hours. Free 30-minute call.',
  },
  nav: { services: 'Services', cases: 'Cases', start: 'Prices', about: 'About', faq: 'FAQ', cta: 'Contact' },
  theme: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
  langSwitch: { label: 'Українська', href: '/' },
  hero: {
    audience: 'For manufacturers and trading companies',
    title: 'What took 4\u00A0hours now takes 5–10\u00A0minutes',
    proofLine: 'That’s how long a commercial offer, an invoice and a workshop task now take together at a workwear manufacturer.',
    lead: 'I automate manual work with systems and AI: documents, commercial offers, orders. I build accounting and management systems and websites that Google finds.',
    ctaMain: 'Free 30-minute call',
    ctaSecond: 'How I work',
    note: 'Before we start, I calculate how many months the automation takes to pay off.',
    picture: {
      label: 'Example: a supplier invoice becomes data in the system',
      doc: 'Supplier PDF invoice',
      total: 'Total',
      sum: '$925',
      arrow: 'AI reads',
      table: 'Purchase in the system',
      rows: [
        ['Twill fabric', '120 m', '$520'],
        ['Fittings', '400 pcs', '$222'],
        ['Reinforced thread', '60 pcs', '$183'],
      ],
      ok: 'A manager checks and confirms',
      sample: 'Example with demo data',
    },
  },
  proof: [
    { value: '−95 %', text: 'time to process an order' },
    { value: '3 documents', text: 'from one action: offer, invoice, workshop task' },
    { value: '≈ +20 %', text: 'orders with the same team after the system launch' },
    { value: '417 pages', text: 'of a client site in Google (Dec 2026), PageSpeed 100' },
  ],
  pain: {
    title: 'Sounds familiar?',
    lead: 'If so, your business already has hours it can win back.',
    cta: 'Let’s look at your case in a free 30-minute call',
    groups: [
      {
        title: 'Documents and routine',
        tab: 0,
        items: [
          ['Managers retype invoices, delivery notes and orders from PDFs, e-mail and messengers into the system by hand.', 'AI reads the document and enters the data into the system; a manager only checks and confirms.'],
          ['A simple question takes hours to answer because contracts, price lists and procedures are scattered across folders.', 'An assistant on your documents answers in seconds and shows which file the answer came from.'],
          ['Product descriptions for the website or a marketplace are written by hand, and hundreds of items have none.', 'AI drafts descriptions in batches from your template; a person edits and publishes.'],
        ],
      },
      {
        title: 'Accounting, data and control',
        tab: 1,
        items: [
          ['Data is copied by hand between Excel, 1C and the CRM, and the numbers never match.', '1C sync: products, prices and sales are entered once, everything else updates automatically.'],
          ['The owner cannot see how many orders there are, what is in stock and who is doing what without calling a manager.', 'One screen for the owner: orders, stock and tasks per person in real time.'],
          ['A customer waits half a day for a price because offers are calculated by hand, and every manager does it differently.', 'The system calculates offers by one set of rules: 5–10 minutes instead of half a day, the same for everyone.'],
          ['The old software is slow, and switching is scary: "everything will break".', 'We move in stages: the old software keeps running until the new part is tested on your data.'],
        ],
      },
      {
        title: 'Website and Google',
        tab: 2,
        items: [
          ['The website exists, but Google barely shows it, and the catalog and prices are updated by hand.', 'Technical SEO and a catalog fed from the system: one client went from 85 to 417 pages in Google in a month.'],
        ],
      },
    ],
    count: ['situation', 'situations', 'situations'],
    how: 'How it gets solved',
  },
  services: {
    title: 'Business process automation: what I do',
    lead: 'Four areas. Pick the one you need: take one, or get a complete system end to end.',
    blocks: [
      {
        tag: 'AI in processes',
        title: 'AI integration for business',
        for: 'For businesses where people spend hours on documents, texts and the same questions.',
        items: [
          ['Reading invoices, waybills and PDFs', 'The manager only checks instead of typing. Running at Brevi.'],
          ['Orders from a message or a voice note', 'AI drafts the order, the manager only confirms it.'],
          ['Product descriptions and SEO texts', 'AI writes a draft by your rules, a person only edits.'],
          ['Search across company documents', 'Ask in your own words and get an answer with a link to the policy or contract.'],
          ['Assistants and data access from ChatGPT or Claude', '"How many orders this week?" right in the chat, without opening the admin panel.'],
        ],
      },
      {
        tag: 'Systems',
        title: 'Custom accounting system and CRM',
        for: 'For businesses that run on spreadsheets, Excel or outdated software.',
        items: [
          ['Orders, customers, stock and production', 'All data in one place, nothing gets lost.'],
          ['Automatic pricing and offers', 'Offers in minutes, the same rules for every manager.'],
          ['Integrations with 1C, the bank, Telegram', 'The new system works together with what you already have.'],
          ['Mobile app for managers', 'Price and order right on site.'],
        ],
      },
      {
        tag: 'Websites',
        title: 'Websites and catalogs Google can find',
        for: 'For online stores, manufacturers and distributors.',
        items: [
          ['Catalog or store with an admin panel or 1C', 'Products and prices update without a developer.'],
          ['Technical SEO and structured data', 'Google finds pages faster and shows them correctly.'],
          ['Loading speed', 'Buyers stay, and Google ranks fast pages higher.'],
          ['Migration without losing rankings', 'Old links lead to the new pages.'],
        ],
      },
      {
        tag: 'Analysis',
        title: 'Requirements, options and architecture',
        for: 'For businesses that want automation but do not yet know what exactly and what it costs.',
        items: [
          ['Process review with the owner and the team', 'We automate what really hurts.'],
          ['Options with cost and timelines', 'Including monthly server and AI costs.'],
          ['Where AI pays off and where it does not', 'No paying for AI where simple automation is enough.'],
          ['Audit of an existing system or website', 'A report with facts and a plan of what to fix first.'],
        ],
      },
    ],
  },
  cases: {
    title: 'Case studies: results at real companies',
    lead: 'I built both systems myself, from requirements to launch, and I support them now.',
    items: [
      {
        tag: 'Workwear manufacturer',
        name: 'Brevi',
        url: 'https://brevi.com.ua',
        title: 'From Google Sheets to its own system with AI',
        text: 'The first working version in about 2 months.',
        rows: [
          ['Offer, invoice and workshop task separately: 4 hours', 'one action, 5–10 minutes'],
          ['Orders with the same team of 2 managers', '≈ +20 %'],
          ['Supplier invoices by hand', 'read by AI, checked by a manager'],
        ],
        shots: [
          { file: 'brevi-ai-invoice', alt: 'Brevi admin: a supplier invoice read by AI, with lines, VAT and the amount to pay' },
          { file: 'brevi-quotes', alt: 'Brevi admin: the list of commercial offers with clients and owners' },
          { file: 'brevi-quote-editor', alt: 'Brevi admin: the commercial offer editor with prices for different volumes' },
        ],
      },
      {
        tag: 'Door hardware',
        name: 'Class Kedr',
        url: 'https://classkedr.com.ua',
        title: 'A new platform and a fast catalog',
        text: 'A website, an admin panel and a mobile app for field managers in place of outdated desktop software.',
        rows: [
          ['Outdated desktop software', '3 directors and 5–7 managers work in it daily'],
          ['Products, prices and sales in 1C', 'synced automatically'],
          ['85 pages in Google', '417 in a month, PageSpeed 100'],
        ],
        shots: [
          { file: 'kedr-orders-1c', alt: 'Class Kedr admin: order history with the 1C transfer status' },
          { file: 'kedr-order-1c', alt: 'Class Kedr admin: an order accepted by 1C, with the document number and products' },
          { file: 'kedr-catalog', alt: 'Class Kedr admin: the product catalog with prices, stock and statuses' },
        ],
      },
    ],
    visit: 'Company website',
    demo: 'Admin screenshots with invented demo data. Click to enlarge.',
    close: 'Close',
  },
  offer: {
    tag: 'Where to start',
    title: 'Audit: where AI and automation will save time in your business',
    steps: [
      '2 one-hour meetings with you and the people who do the work.',
      'A written plan in 5 working days: 3–5 processes, hours saved per week, cost, timeline and payback in months.',
      'The audit fee is credited to the project.',
    ],
    priceLabel: 'Paid audit, fixed price',
    price: '$120',
    free: 'Only the first 30-minute call is free. The audit fee is credited to the project.',
    term: 'Plan in 5 working days',
    payment: 'Payment after we agree on the scope.',
    payback: 'Before we start, I calculate how many months the automation takes to pay off.',
    cta: 'Book an audit',
    prices: {
      title: 'Prices',
      rows: [
        ['First call, 30 min', 'Free', '2–3 processes worth automating first'],
        ['Audit', '$120', 'Plan in 5 working days; the fee is credited to the project'],
        ['First automation', 'from $600', 'Working version in 3–5 working days; fixed price per stage'],
      ],
    },
  },
  how: {
    title: 'How we work',
    whyTitle: 'Why it is easier with me',
    steps: [
      ['Free call, 30 min', 'I name 2–3 processes worth automating first.'],
      ['Paid audit, $120', '2 one-hour meetings and a written plan in 5 working days: hours saved, cost, timeline, payback in months.'],
      ['First working version in 3–5 working days', 'One automation your team already uses. Then I add the rest piece by piece.'],
      ['Support', 'Once a month, a short report: how many hours were saved.'],
    ],
    why: [
      ['One person responsible', 'Requirements, development, launch and support in one pair of hands, no middlemen.'],
      ['Every change is checked', 'Automated tests check the system before every update, so new things do not break old ones.'],
      ['Your data under control', 'I explain what data AI sees and where it is stored. What must stay private stays private.'],
      ['Honest about AI', 'I say plainly where AI is not needed. We estimate its cost in advance.'],
    ],
  },
  about: {
    title: 'About me',
    photoAlt: 'Vitaliy Tsiupin',
    role: 'AI Automation & Integration Engineer',
    paragraphs: [
      'I am a developer who builds systems for businesses. I enjoy putting a company’s processes into one system, setting up automation and seeing the team spend less time and earn faster.',
      'I studied marketing and worked in marketing consulting. I moved into programming because I saw that few developers try to understand a company’s business processes. So I start with a talk about your business, not with technology.',
      'I work FDE-style (Forward Deployed Engineer): directly with the business, from requirements to a running system.',
      'I work with .NET, React and modern AI models. Systems I built are used every day at Brevi and Class Kedr.',
    ],
  },
  faq: {
    title: 'FAQ',
    items: [
      ['How much does it cost?', 'The first 30-minute call is free. The audit costs $120, and that amount is credited to the project. The first automation costs from $600. The implementation price is fixed per stage, with no hourly meter.'],
      ['Will AI make up data?', 'AI prepares a draft, a person confirms it. We test quality on your real documents before launch.'],
      ['We already have 1C or a CRM. Do we have to replace it?', 'No. More often the new part connects to what already works.'],
      ['What if you disappear?', 'The code, access and documentation belong to you. Another developer can support the system.'],
      ['How long does it take?', 'The plan after the audit takes 5 working days. The first working automation takes 3–5 working days. A full accounting system for a workwear manufacturer reached its first working version in about 2 months.'],
      ['What do you need from us?', '2 one-hour meetings with you and the people who do the work, and sample documents: invoices, offers, spreadsheets. After that, you check each new version.'],
      ['Do you work with small businesses?', 'Yes, small and medium ones: manufacturing, wholesale, retail, services.'],
    ],
  },
  contact: {
    title: 'Tell me what takes your team’s time',
    lead: 'One sentence is enough. I will reply and suggest a time to talk.',
    main: 'Message me on Telegram',
    phone: 'Phone and Viber',
    profiles: 'Profiles',
  },
  footer: { line: 'Business systems and AI automation · Ukraine' },
  notFound: { title: 'Page not found', back: 'Back to home' },
};
