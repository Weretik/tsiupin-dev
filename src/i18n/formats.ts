// Texts of the hidden /formats page (work formats and prices). Prices are in US dollars in both languages.

export interface Format {
  name: string;
  price: string;
  unit: string;
  for: string;
  includes: string[];
  terms: string[];
}

export interface FormatsContent {
  meta: { title: string; description: string };
  back: string;
  title: string;
  lead: string;
  updated: string;
  formats: Format[];
  plans: { title: string; lead: string; rows: { name: string; price: string; hours: string; reply: string; extra: string }[]; cols: [string, string, string, string]; note: string };
  ranges: { title: string; lead: string; rows: [string, string][] };
  payment: { title: string; items: string[] };
  notIncluded: { title: string; items: string[] };
  cta: string;
}

export const formatsUk: FormatsContent = {
  meta: {
    title: 'Формати роботи і ціни · Віталій Цюпін',
    description: 'Формати співпраці: консультація, аудит, проєкт під ключ, погодинна робота і щомісячний супровід. Ціни в доларах США.',
  },
  back: 'На головну',
  title: 'Формати роботи і ціни',
  lead: 'Оберіть, як зручно працювати: разовий аудит, проєкт з фіксованою ціною, оплата за години або щомісячний супровід. Усі ціни в доларах США.',
  updated: 'Ціни актуальні на грудень 2026.',
  formats: [
    {
      name: 'Консультація',
      price: '$0',
      unit: '30 хвилин',
      for: 'Зрозуміти, чи варто автоматизувати ваш процес і з чого почати.',
      includes: ['Онлайн-дзвінок 30 хвилин', 'Розбір одного процесу', 'Чесна відповідь, чи окупиться автоматизація'],
      terms: ['Запис через Telegram, дзвінок протягом 1–2 робочих днів'],
    },
    {
      name: 'Аудит процесів',
      price: '$120',
      unit: 'фіксовано',
      for: 'Отримати план: що автоматизувати, скільки це коштує і за скільки місяців окупиться.',
      includes: ['2 зустрічі по 1 годині з вами і людьми, які виконують роботу', 'Письмовий план: години, які звільняються, ціна, терміни, окупність у місяцях', '3–5 конкретних задач для автоматизації, від найвигіднішої'],
      terms: ['План за 5 робочих днів', 'Якщо замовляєте впровадження, $120 зараховуються в його ціну'],
    },
    {
      name: 'Проєкт під ключ',
      price: 'від $600',
      unit: 'фіксована ціна за етап',
      for: 'Автоматизувати конкретний процес або зробити систему, сайт чи ШІ-функцію.',
      includes: ['Вимоги, розробка, тести і запуск', 'Перша робоча версія за 3–5 робочих днів', 'Навчання ваших людей і інструкція', '30 днів безкоштовного виправлення помилок після здачі етапу'],
      terms: ['Етап триває 1–3 тижні', 'Ціна фіксується до старту етапу і не змінюється, якщо не змінюється обсяг'],
    },
    {
      name: 'Погодинно',
      price: '$30',
      unit: 'за годину розробки',
      for: 'Доробки до існуючої системи, інтеграції, задачі без чіткого обсягу.',
      includes: ['Розробка, інтеграції, виправлення: $30/год', 'Консультації, архітектура, ревʼю коду: $40/год', 'Звіт по годинах і зробленому щотижня'],
      terms: ['Мінімум 1 година, облік з кроком 30 хвилин', 'Пакет 10 годин наперед: $280 замість $300'],
    },
  ],
  plans: {
    title: 'Підписка: щомісячний супровід',
    lead: 'Для систем, які вже працюють: я стежу, виправляю і доробляю, а раз на місяць ви отримуєте звіт, що зроблено.',
    cols: ['Годин на місяць', 'Відповідь', 'Понад пакет', 'Ціна'],
    rows: [
      { name: 'Базовий', price: '$150/міс', hours: 'до 5 годин', reply: 'протягом 1 робочого дня', extra: '$30/год' },
      { name: 'Стандарт', price: '$400/міс', hours: 'до 15 годин', reply: 'того ж робочого дня', extra: '$28/год' },
      { name: 'Розвиток', price: '$800/міс', hours: 'до 32 годин', reply: 'до 4 робочих годин', extra: '$25/год' },
    ],
    note: 'У кожен план входять: моніторинг роботи системи, виправлення помилок, оновлення залежностей і щомісячний звіт. Невикористані години переносяться на 1 наступний місяць. Підписку можна зупинити з наступного місяця.',
  },
  ranges: {
    title: 'Орієнтири цін на проєкти',
    lead: 'Точну ціну називаю після консультації або аудиту, коли видно обсяг.',
    rows: [
      ['Перша автоматизація одного процесу', 'від $600'],
      ['ШІ-бот або асистент для сайту чи Telegram', '$500–1 000'],
      ['ШІ-функція в систему: читання документів, класифікація, описи товарів', '$1 000–2 500'],
      ['CRM або адмінка під ваш процес, 1–2 модулі', '$3 000–6 000'],
      ['Сайт-каталог з технічним SEO', '$2 000–4 000'],
    ],
  },
  payment: {
    title: 'Як проходить оплата',
    items: [
      'Аудит: 100% перед стартом.',
      'Проєкт: 50% перед етапом, 50% після здачі етапу. Наступний етап стартує після оплати попереднього.',
      'Погодинно: пакет годин наперед або рахунок щотижня за фактичні години.',
      'Підписка: щомісяця наперед, до 5 числа.',
      'Спосіб оплати і валюту розрахунку узгоджуємо до старту.',
    ],
  },
  notIncluded: {
    title: 'Що оплачується окремо',
    items: [
      'Сервер, домен, платні сервіси і ліцензії: ви платите провайдеру напряму, зазвичай $15–100 на місяць для малого бізнесу.',
      'Запити до ШІ-моделей (OpenAI, Anthropic, Google): за фактом використання, на ваш акаунт, щоб ви бачили кожен долар.',
    ],
  },
  cta: 'Обговорити в Telegram',
};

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
      { name: 'Growth', price: '$800/mo', hours: 'up to 32 hours', reply: 'within 4 working hours', extra: '$25/h' },
    ],
    note: 'Every plan includes system monitoring, bug fixes, dependency updates and a monthly report. Unused hours carry over to the next month only. You can stop the subscription from the next month.',
  },
  ranges: {
    title: 'Project price guide',
    lead: 'I give the exact price after the call or the audit, once the scope is clear.',
    rows: [
      ['First automation of one process', 'from $600'],
      ['AI bot or assistant for a website or Telegram', '$500–1,000'],
      ['AI feature in a system: reading documents, classification, product descriptions', '$1,000–2,500'],
      ['CRM or admin panel for your process, 1–2 modules', '$3,000–6,000'],
      ['Catalog website with technical SEO', '$2,000–4,000'],
    ],
  },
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
