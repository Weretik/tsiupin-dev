import type { ServiceContent } from '../model/types';

// Figures are the Brevi case on the home page (src/i18n/uk.ts, en.ts); prices match /formats and the home page.
const uk: ServiceContent = {
  slug: 'ai-automation',
  meta: {
    title: 'Автоматизація бізнес-процесів з ШІ: рахунки, КП, документи',
    description:
      'ШІ читає рахунки і готує КП, менеджер лише перевіряє. У виробника спецодягу КП, рахунок і завдання в цех за 5–10 хвилин замість 4 годин. Від 25 000 грн.',
  },
  name: 'Автоматизація з ШІ',
  serviceType: 'Автоматизація бізнес-процесів з ШІ',
  audience: 'Для виробництв і торгових компаній',
  h1: 'Автоматизація бізнес-процесів з ШІ: рахунки, КП і документи без ручного вводу',
  lead: 'ШІ читає документи і готує чернетки, система рахує ціни за одними правилами, а менеджер лише перевіряє і підтверджує.',
  problem: {
    title: 'Де зараз губляться години',
    items: [
      'Менеджери передруковують рахунки постачальників, накладні й замовлення з PDF, пошти і месенджерів.',
      'Комерційну пропозицію рахують вручну, кожен менеджер по-своєму, і клієнт чекає ціну пів дня.',
      'КП, рахунок і завдання в цех роблять окремо, і одні й ті самі дані вводять тричі.',
      'Команда не росте, а замовлень більше вже не взяти: увесь час іде на документи.',
    ],
  },
  how: {
    title: 'Як я автоматизую процеси з ШІ',
    steps: [
      ['Розбираю процес з людьми, які його роблять', 'Рахую, скільки годин на тиждень він забирає, і де ШІ окупиться, а де вистачить звичайної автоматизації.'],
      ['ШІ читає документи', 'Рахунок чи накладна з PDF стають рядками в системі. Менеджер бачить чернетку і підтверджує її.'],
      ['Ціни і КП рахує система', 'Одні правила для всіх менеджерів; з однієї дії виходять КП, рахунок і завдання в цех.'],
      ['Перевіряю на ваших документах до запуску', 'Якість ШІ міряю на реальних прикладах, витрати на нього рахуємо заздалегідь.'],
    ],
  },
  cases: {
    title: 'Кейс: виробник спецодягу Brevi',
    items: [
      {
        company: 'Brevi',
        title: 'З Google-таблиць у власну систему з ШІ',
        text: 'Перша робоча версія приблизно за 2 місяці. Систему щодня використовують менеджери і цех.',
        rows: [
          ['КП, рахунок і завдання в цех окремо: 4 години', 'одна дія, 5–10 хвилин'],
          ['Рахунки постачальників вводили вручну', 'читає ШІ, менеджер перевіряє'],
          ['Замовлень тією ж командою з 2 менеджерів', '≈ +20 %'],
        ],
      },
    ],
  },
  price: {
    title: 'Скільки коштує автоматизація з ШІ',
    from: 'від 25 000 грн',
    amount: 25000,
    currency: 'UAH',
    note: 'Перша автоматизація одного процесу. Ціна фіксується за етап до старту, без погодинного «лічильника».',
    includes: [
      'Вимоги, розробка, тести і запуск',
      'Перша робоча версія за 3–5 робочих днів',
      'Навчання ваших людей і інструкція',
      '30 днів безкоштовного виправлення помилок після здачі етапу',
    ],
  },
  faq: {
    title: 'Питання про автоматизацію з ШІ',
    items: [
      ['Чи не вигадуватиме ШІ дані?', 'ШІ готує чернетку, людина підтверджує. Якість перевіряємо на ваших реальних документах до запуску.'],
      ['Які документи можна автоматизувати?', 'Рахунки і накладні постачальників, замовлення з пошти чи месенджера, комерційні пропозиції, описи товарів. Почнемо з того, що забирає найбільше годин.'],
      ['Скільки коштуватиме сам ШІ щомісяця?', 'Рахую до старту, на вашій кількості документів. Там, де ШІ не окупиться, пропоную звичайну автоматизацію.'],
      ['У нас уже є облікова програма або CRM. Треба все міняти?', 'Ні. Частіше нова частина підключається до того, що вже працює.'],
    ],
  },
  cta: {
    title: 'Розкажіть, який документ забирає найбільше часу',
    lead: 'Перша розмова на 30 хвилин безкоштовна: назву 2–3 процеси, які варто автоматизувати першими.',
  },
};

const en: ServiceContent = {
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
    note: 'The first automation of one process. The price is fixed per stage before the start, with no hourly meter.',
    includes: [
      'Requirements, development, tests and launch',
      'First working version in 3–5 working days',
      'Training for your team and a guide',
      '30 days of free bug fixes after each stage',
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

export const aiAutomation = { uk, en };
