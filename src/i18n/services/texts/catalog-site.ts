import type { ServiceContent } from '../model/types';

// Figures are the Kedr and Brevi cases on the home page; prices match /formats («Сайт-каталог»).
const uk: ServiceContent = {
  slug: 'catalog-site',
  meta: {
    title: 'Швидкий сайт-каталог під SEO для виробника і опту, PageSpeed 100 — Віталій Цюпін',
    description:
      'Роблю швидкі сайти-каталоги з технічним SEO: PageSpeed 100, у Class Kedr 85 → 417 сторінок у Google за місяць. Товари і ціни з вашої системи. Від 80 000 грн.',
  },
  name: 'Сайт-каталог під SEO',
  serviceType: 'Розробка сайту-каталогу з технічним SEO',
  audience: 'Для виробників, оптових компаній і дистриб’юторів',
  h1: 'Швидкий сайт-каталог під SEO: PageSpeed 100 і сторінки, які знаходить Google',
  lead: 'Каталог будується з даних вашої системи, тож товари і ціни оновлюються без програміста, а технічне SEO закладене з першого дня.',
  problem: {
    title: 'Чому сайт не приводить клієнтів',
    items: [
      'Google майже не показує сторінки товарів і категорій.',
      'Сайт повільно відкривається на телефоні, і покупці йдуть раніше, ніж побачать ціну.',
      'Каталог і ціни оновлюють руками, і на сайті застарілі дані.',
      'SEO-спеціаліст скаржиться на швидкість і помилки, а виправити їх у старому сайті складно.',
    ],
  },
  how: {
    title: 'Як я роблю каталог',
    steps: [
      ['Каталог з ваших даних', 'Товари, категорії, ціни й фото приходять з адмінки вашої системи. Сторінки оновлюються самі.'],
      ['Технічне SEO з першого дня', 'Окрема сторінка під кожну категорію і товар, заголовки, мікророзмітка, sitemap, правильні адреси і коди помилок.'],
      ['Швидкість', 'Сайт працює на мережі Cloudflare, близько до покупця; картинки легкі і не зсувають сторінку під час завантаження.'],
      ['Тексти для SEO в адмінці', 'Опис категорії, заголовок і опис для Google редагує ваша людина, без програміста.'],
    ],
  },
  cases: {
    title: 'Кейси: Class Kedr і Brevi',
    items: [
      {
        company: 'Class Kedr',
        title: 'Каталог дверної фурнітури',
        text: 'Товари, ціни й залишки беруться з системи компанії, сайт оновлюється сам.',
        rows: [
          ['85 сторінок у Google', '417 за місяць'],
          ['PageSpeed нового сайту', '100'],
        ],
      },
      {
        company: 'Brevi',
        title: 'Новий каталог спецодягу',
        text: 'Каталог з власної системи виробника, тексти і SEO редагують в адмінці.',
        rows: [['SEO-спеціаліст скаржився на швидкість: PageSpeed 81 / 83', 'новий каталог: PageSpeed 100']],
      },
    ],
  },
  price: {
    title: 'Вартість',
    from: 'від 80 000 грн',
    amount: 80000,
    currency: 'UAH',
    note: 'Сайт-каталог або інтернет-магазин з технічним SEO. Точну суму фіксую після розмови, коли видно обсяг каталогу.',
    includes: [
      'Каталог з адмінки вашої системи',
      'Технічне SEO, мікророзмітка і sitemap',
      'Перевірка PageSpeed на мобільному перед запуском',
      '30 днів безкоштовного виправлення помилок після здачі етапу',
    ],
  },
  faq: {
    title: 'Питання про сайт-каталог',
    items: [
      ['Чи гарантуєте ви місця в Google?', 'Ні, місця не гарантує ніхто. Я гарантую технічну основу: швидкість, правильні сторінки і розмітку. У Class Kedr це дало 85 → 417 сторінок у Google за місяць.'],
      ['Звідки беруться товари і ціни?', 'З адмінки вашої системи. Ви змінюєте товар в одному місці, сайт оновлюється сам.'],
      ['Хто писатиме тексти для SEO?', 'Ваша людина в адмінці, без програміста. Можна додати ШІ, який готує чернетки описів.'],
      ['Скільки коштує хостинг?', 'Сайт Class Kedr працює на Cloudflare. Точну суму на місяць рахую під ваш каталог до старту.'],
    ],
  },
  cta: {
    title: 'Надішліть адресу вашого сайту',
    lead: 'Перша розмова на 30 хвилин безкоштовна: скажу, що заважає Google і покупцям, і з чого почати.',
  },
};

const en: ServiceContent = {
  slug: 'catalog-site',
  meta: {
    title: 'Fast SEO catalog website for manufacturers and wholesale, PageSpeed 100 — Vitaliy Tsiupin',
    description:
      'I build fast catalog websites with technical SEO: PageSpeed 100, 85 → 417 pages in Google in a month at Class Kedr. Products and prices from your own system. From $2,000.',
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
    title: 'How I build the catalog',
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
    title: 'Price',
    from: 'from $2,000',
    amount: 2000,
    currency: 'USD',
    note: 'A catalog website or an online store with technical SEO. I fix the exact amount after a call, once I see the catalog size.',
    includes: [
      'A catalog from your system’s admin panel',
      'Technical SEO, structured data and a sitemap',
      'A mobile PageSpeed check before launch',
      '30 days of free bug fixes after each stage',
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

export const catalogSite = { uk, en };
