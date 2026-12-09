import type { ServiceContent } from '../../model/types';

// Figures are the Kedr and Brevi cases on the home page; prices match /formats («Сайт-каталог»).
export const en: ServiceContent = {
  slug: 'catalog-site',
  meta: {
    title: 'Fast SEO catalog website for manufacturers, PageSpeed 100',
    description:
      'A fast catalog website with technical SEO for manufacturers and wholesale: PageSpeed 100, 85 → 417 pages in Google in a month at Class Kedr. In blocks from $200.',
  },
  name: 'SEO catalog website',
  serviceType: 'Catalog website development with technical SEO',
  audience: 'For manufacturers, wholesalers and distributors',
  h1: 'A fast SEO catalog website: PageSpeed 100 and pages Google finds',
  lead: 'The catalog is built from your own system, so products and prices update without a developer, and technical SEO is there from day one.',
  problem: {
    title: 'Why the website brings no clients',
    items: [
      'Google barely shows the product and category pages.',
      'The website loads slowly on a phone, and buyers leave before they see a price.',
      'The catalog and prices are updated by hand, so the website shows old data.',
      'The SEO specialist complains about speed and errors, and the old website is hard to fix.',
    ],
  },
  how: {
    title: 'How I build an SEO catalog website',
    steps: [
      ['A catalog from your data', 'Products, categories, prices and photos come from your system’s admin panel. Pages update by themselves.'],
      ['Technical SEO from day one', 'A page for every category and product, titles, structured data, a sitemap, clean addresses and proper error codes.'],
      ['Speed', 'The website runs on the Cloudflare network, close to the buyer; images are light and do not shift the page while it loads.'],
      ['SEO texts in the admin panel', 'Your person edits the category text and the title and description for Google, without a developer.'],
    ],
  },
  cases: {
    title: 'Cases: Class Kedr and Brevi',
    items: [
      {
        company: 'Class Kedr',
        title: 'A door hardware catalog',
        text: 'Products, prices and stock come from the company’s system; the website updates by itself.',
        rows: [
          ['85 pages in Google', '417 in a month'],
          ['PageSpeed of the new website', '100'],
        ],
      },
      {
        company: 'Brevi',
        title: 'A new workwear catalog',
        text: 'A catalog from the manufacturer’s own system; texts and SEO are edited in the admin panel.',
        rows: [['SEO specialist kept flagging site speed: PageSpeed 81 / 83', 'new catalog: PageSpeed 100']],
      },
    ],
  },
  price: {
    title: 'How much a catalog website costs',
    from: 'from $2,000',
    amount: 2000,
    currency: 'USD',
    note: 'A catalog website or an online store with technical SEO. I fix the exact amount after a call, once I see the catalog size.',
    start: 'You can pay in blocks from $200',
    includes: [
      'A catalog from your system’s admin panel',
      'Technical SEO, structured data and a sitemap',
      'A mobile PageSpeed check before launch',
      '30 days of free bug fixes after each block',
    ],
  },
  faq: {
    title: 'Questions about a catalog website',
    items: [
      ['Do you guarantee positions in Google?', 'No, nobody can. I guarantee the technical base: speed, proper pages and markup. At Class Kedr that gave 85 → 417 pages in Google in a month.'],
      ['Where do products and prices come from?', 'From your system’s admin panel. You change a product in one place and the website updates by itself.'],
      ['Who writes the SEO texts?', 'Your person, in the admin panel, without a developer. AI can be added to prepare draft descriptions.'],
      ['How much does hosting cost?', 'The Class Kedr website runs on Cloudflare. I calculate the monthly cost for your catalog before the start.'],
    ],
  },
  cta: {
    title: 'Send me your website address',
    lead: 'The first 30-minute call is free: I tell you what holds back Google and buyers, and where to start.',
  },
};
