// Texts of the hidden /formats page (work formats and prices): hryvnias on the Ukrainian page, US dollars on the English one.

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
  /** The full price list by direction: [service, price]. */
  list: { title: string; lead: string; groups: { title: string; rows: [string, string][] }[] };
  /** Heading of the links to the service landing pages. */
  services: string;
  payment: { title: string; items: string[] };
  notIncluded: { title: string; items: string[] };
  cta: string;
}

export const formatsUk: FormatsContent = {
  meta: {
    title: 'Формати роботи і ціни · Віталій Цюпін',
    description: 'Формати співпраці: консультація, аудит, проєкт під ключ, погодинна робота і щомісячний супровід. Ціни в гривнях.',
  },
  back: 'На головну',
  title: 'Формати роботи і ціни',
  lead: 'Оберіть, як зручно працювати: разовий аудит, проєкт з фіксованою ціною, оплата за години або щомісячний супровід. Усі ціни в гривнях.',
  updated: 'Ціни актуальні на грудень 2026.',
  formats: [
    {
      name: 'Консультація',
      price: '0 грн',
      unit: '30 хвилин',
      for: 'Зрозуміти, чи варто автоматизувати ваш процес і з чого почати.',
      includes: ['Онлайн-дзвінок 30 хвилин', 'Розбір одного процесу', 'Чесна відповідь, чи окупиться автоматизація'],
      terms: ['Запис через Telegram, дзвінок протягом 1–2 робочих днів'],
    },
    {
      name: 'Аудит процесів',
      price: '5 000 грн',
      unit: 'фіксовано',
      for: 'Отримати план: що автоматизувати, скільки це коштує і за скільки місяців окупиться.',
      includes: ['2 зустрічі по 1 годині з вами і людьми, які виконують роботу', 'Письмовий план: години, які звільняються, ціна, терміни, окупність у місяцях', '3–5 конкретних задач для автоматизації, від найвигіднішої'],
      terms: ['План за 5 робочих днів', 'Якщо замовляєте впровадження, 5 000 грн зараховуються в його ціну'],
    },
    {
      name: 'Проєкт під ключ',
      price: 'від 25 000 грн',
      unit: 'фіксована ціна за етап',
      for: 'Автоматизувати конкретний процес або зробити систему, сайт чи ШІ-функцію.',
      includes: ['Вимоги, розробка, тести і запуск', 'Перша робоча версія за 3–5 робочих днів', 'Навчання ваших людей і інструкція', '30 днів безкоштовного виправлення помилок після здачі етапу'],
      terms: ['Етап триває 1–3 тижні', 'Ціна фіксується до старту етапу і не змінюється, якщо не змінюється обсяг'],
    },
    {
      name: 'Погодинно',
      price: '1 200 грн',
      unit: 'за годину розробки',
      for: 'Доробки до існуючої системи, інтеграції, задачі без чіткого обсягу.',
      includes: ['Розробка, інтеграції, виправлення: 1 200 грн/год', 'Консультації, архітектура, ревʼю коду: 1 600 грн/год', 'Звіт по годинах і зробленому щотижня'],
      terms: ['Мінімум 1 година, облік з кроком 30 хвилин', 'Пакет 10 годин наперед: 11 200 грн замість 12 000 грн'],
    },
  ],
  plans: {
    title: 'Підписка: щомісячний супровід',
    lead: 'Для систем, які вже працюють: я стежу, виправляю і доробляю, а раз на місяць ви отримуєте звіт, що зроблено.',
    cols: ['Годин на місяць', 'Відповідь', 'Понад пакет', 'Ціна'],
    rows: [
      { name: 'Базовий', price: '6 000 грн/міс', hours: 'до 5 годин', reply: 'протягом 1 робочого дня', extra: '1 200 грн/год' },
      { name: 'Стандарт', price: '16 000 грн/міс', hours: 'до 15 годин', reply: 'того ж робочого дня', extra: '1 120 грн/год' },
      { name: 'Розвиток', price: '32 000 грн/міс', hours: 'до 32 годин', reply: 'того ж робочого дня', extra: '1 000 грн/год' },
    ],
    note: 'У кожен план входять: моніторинг роботи системи, виправлення помилок, оновлення залежностей і щомісячний звіт. Невикористані години переносяться на 1 наступний місяць. Підписку можна зупинити з наступного місяця.',
  },
  list: {
    title: 'Повний прайс',
    lead: 'Ціни на типові задачі. Точну суму фіксую після консультації або аудиту, коли видно обсяг; «від» означає найменший типовий обсяг.',
    groups: [
      {
        title: 'ШІ в бізнес-процесах',
        rows: [
          ['Перша автоматизація одного процесу', 'від 25 000 грн'],
          ['ШІ-бот або асистент для сайту чи Telegram', '20 000–40 000 грн'],
          ['ШІ-функція в існуючу систему: читання документів, класифікація, описи товарів і SEO-тексти', '40 000–100 000 грн'],
          ['Замовлення з повідомлення або голосового: ШІ готує чернетку, менеджер підтверджує', 'від 60 000 грн'],
          ['Пошук відповідей по документах компанії з посиланням на джерело', 'від 60 000 грн'],
          ['MCP-сервер: ваша система в Claude чи ChatGPT, люди працюють з даними через чат', 'від 50 000 грн'],
          ['Інтерактивні екрани в чаті: перегляд, кнопки підтвердження (до MCP-сервера)', 'від 32 000 грн'],
          ['Перевірка якості і безпеки ШІ: тести відповідей, захист від prompt injection, контроль витрат', 'від 25 000 грн'],
        ],
      },
      {
        title: 'Системи, сайти, застосунки',
        rows: [
          ['CRM або адмінка під ваш процес, 1–2 модулі', '120 000–240 000 грн'],
          ['Система обліку: замовлення, склад, виробництво, права доступу; поетапно', 'від 400 000 грн'],
          ['Сайт-каталог або інтернет-магазин з технічним SEO', '80 000–160 000 грн'],
          ['Мобільний застосунок React Native до вашої системи', 'від 160 000 грн'],
          ['Інтеграція: Google Sheets, Telegram-бот, банківські виписки (одна)', 'від 16 000 грн'],
          ['Розгортання в хмарі і автоматичний CI/CD', 'від 12 000 грн'],
          ['Backend і API (.NET, PostgreSQL), доробки існуючої системи', '1 200 грн/год'],
        ],
      },
      {
        title: 'Аналіз і консультації',
        rows: [
          ['Консультація, 30 хвилин', '0 грн'],
          ['Аудит процесів з планом і окупністю', '5 000 грн'],
          ['Збір вимог з власником і менеджерами, проєктування рішення', '1 600 грн/год'],
          ['Проєктування ШІ-функції: модель, підхід, вартість на місяць', 'від 12 000 грн'],
          ['Архітектурний аудит системи зі звітом і планом виправлень', 'від 25 000 грн'],
          ['Консультація з архітектури або ревʼю коду', '1 600 грн/год'],
        ],
      },
    ],
  },
  services: 'Детальніше про послуги з кейсами',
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
      'Сервер, домен, платні сервіси і ліцензії: ви платите провайдеру напряму, зазвичай 600–4 000 грн на місяць для малого бізнесу.',
      'Запити до ШІ-моделей (OpenAI, Anthropic, Google): за фактом використання, на ваш акаунт, щоб ви бачили кожну витрачену гривню.',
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
