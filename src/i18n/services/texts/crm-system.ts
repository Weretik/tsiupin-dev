import type { ServiceContent } from '../model/types';

// Figures are the Brevi and Class Kedr cases on the home page; prices match /formats («CRM або адмінка під ваш процес»).
const uk: ServiceContent = {
  slug: 'crm-system',
  meta: {
    title: 'Система обліку і CRM на замовлення для виробництва й торгівлі — Віталій Цюпін',
    description:
      'Розробляю систему обліку і CRM під ваш процес: замовлення, клієнти, склад, виробництво, ціни і КП. Виробник спецодягу перейшов з Google-таблиць за 2 місяці. Від 120 000 грн.',
  },
  name: 'Система обліку й CRM',
  serviceType: 'Розробка системи обліку і CRM на замовлення',
  audience: 'Для бізнесу, який живе в таблицях, Excel або застарілій програмі',
  h1: 'Система обліку і CRM на замовлення: замовлення, склад і виробництво в одному місці',
  lead: 'Збираю процеси вашої компанії в одну систему: дані вводять один раз, ціни і документи рахуються за одними правилами, власник бачить усе без дзвінків менеджерам.',
  problem: {
    title: 'Коли таблиць уже не вистачає',
    items: [
      'Замовлення, клієнти і склад розкидані по таблицях, і цифри в різних місцях не сходяться.',
      'Власник не бачить, скільки замовлень, що на складі і хто що робить, поки не подзвонить менеджеру.',
      'Стара програма гальмує, а переходити страшно: «все зламається».',
      'Менеджери на виїзді не можуть швидко дати клієнту ціну і оформити замовлення.',
    ],
  },
  how: {
    title: 'Як я будую систему',
    steps: [
      ['Розбираю процес з власником і командою', 'Автоматизуємо те, що реально болить, а не все підряд.'],
      ['Облік замовлень, клієнтів, складу і виробництва', 'Усі дані в одному місці, з правами доступу для кожної ролі.'],
      ['Ціни, КП і документи рахує система', 'Однакові правила для всіх менеджерів; інтеграції з банком і Telegram.'],
      ['Переносимо поетапно', 'Стара програма працює, поки нова частина не перевірена на ваших даних. Для менеджерів на виїзді є мобільний застосунок.'],
    ],
  },
  cases: {
    title: 'Кейси: Brevi і Class Kedr',
    items: [
      {
        company: 'Brevi',
        title: 'З Google-таблиць у власну систему з ШІ',
        text: 'Перша робоча версія приблизно за 2 місяці.',
        rows: [
          ['КП, рахунок і завдання в цех окремо: 4 години', 'одна дія, 5–10 хвилин'],
          ['Замовлень тією ж командою з 2 менеджерів', '≈ +20 %'],
        ],
      },
      {
        company: 'Class Kedr',
        title: 'Нова платформа замість застарілої програми',
        text: 'Сайт, адмінка і мобільний застосунок для менеджерів на виїзді.',
        rows: [['Застаріла десктоп-програма', 'щодня працюють 3 керівники і 5–7 менеджерів']],
      },
    ],
  },
  price: {
    title: 'Вартість',
    from: 'від 120 000 грн',
    amount: 120000,
    currency: 'UAH',
    note: 'CRM або адмінка під ваш процес, 1–2 модулі. Більша система обліку будується поетапно, ціна фіксується за кожен етап.',
    includes: [
      'Вимоги, розробка, тести і запуск',
      'Ролі і права доступу для команди',
      'Навчання ваших людей і інструкція',
      '30 днів безкоштовного виправлення помилок після здачі етапу',
    ],
  },
  faq: {
    title: 'Питання про систему обліку і CRM',
    items: [
      ['Чому не готова CRM?', 'Готова CRM підходить, якщо ваш процес стандартний. Якщо ціни, КП чи виробництво рахуються по-своєму, система під процес економить більше часу.'],
      ['Скільки часу це займе?', 'Перша робоча версія для виробника спецодягу вийшла приблизно за 2 місяці. Перша автоматизація одного процесу займає 3–5 робочих днів.'],
      ['Що буде, якщо ви зникнете?', 'Код, доступи і документація належать вам. Систему може підтримувати інший розробник.'],
      ['Чи буде мобільний застосунок?', 'Якщо потрібно менеджерам на виїзді. У Class Kedr ціну і замовлення оформлюють прямо на об’єкті.'],
    ],
  },
  cta: {
    title: 'Розкажіть, у чому зараз ведете облік',
    lead: 'Перша розмова на 30 хвилин безкоштовна: скажу, з якої частини системи варто почати.',
  },
};

const en: ServiceContent = {
  slug: 'crm-system',
  meta: {
    title: 'Custom accounting system and CRM for manufacturing and trade — Vitaliy Tsiupin',
    description:
      'I build an accounting system and CRM around your process: orders, clients, stock, production, prices and quotes. A workwear manufacturer moved off Google Sheets in 2 months. From $3,000.',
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
    title: 'How I build the system',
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
    title: 'Price',
    from: 'from $3,000',
    amount: 3000,
    currency: 'USD',
    note: 'A CRM or admin panel for your process, 1–2 modules. A larger accounting system is built in stages, with a fixed price per stage.',
    includes: [
      'Requirements, development, tests and launch',
      'Roles and access rights for the team',
      'Training for your team and a guide',
      '30 days of free bug fixes after each stage',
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

export const crmSystem = { uk, en };
