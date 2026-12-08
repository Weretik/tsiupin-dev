import type { ServiceContent } from '../model/types';

// The audit offer from the home page (offer, how) and /formats; the case shows the Brevi result as an example.
const uk: ServiceContent = {
  slug: 'process-audit',
  meta: {
    title: 'Аудит бізнес-процесів: де ШІ і автоматизація заощадять час — Віталій Цюпін',
    description:
      'Аудит процесів за 5 000 грн: 2 зустрічі по годині і письмовий план за 5 робочих днів з годинами економії, вартістю, строком і окупністю. Сума зараховується в проєкт.',
  },
  name: 'Аудит процесів',
  serviceType: 'Аудит бізнес-процесів для автоматизації',
  audience: 'Для бізнесу, який хоче автоматизацію, але ще не знає, що саме і скільки це коштує',
  h1: 'Аудит бізнес-процесів: де ШІ і автоматизація заощадять час',
  lead: 'За 5 робочих днів ви отримуєте письмовий план: які процеси автоматизувати першими, скільки годин це звільнить, скільки коштуватиме і за скільки місяців окупиться.',
  problem: {
    title: 'З чим приходять на аудит',
    items: [
      'Хочеться впровадити ШІ, але незрозуміло, де він справді окупиться.',
      'Пропозиції розробників не порівняти: різні обсяги, строки і ціни.',
      'Команда зайнята рутиною, але ніхто не рахував, скільки годин на неї йде.',
      'Є система або сайт, і незрозуміло, що в них виправляти першим.',
    ],
  },
  how: {
    title: 'Як проходить аудит',
    steps: [
      ['Безкоштовна розмова, 30 хв', 'Називаю 2–3 процеси, які варто автоматизувати першими.'],
      ['2 зустрічі по годині', 'З вами і людьми, які роблять роботу. Розбираємо процеси на ваших документах.'],
      ['Письмовий план за 5 робочих днів', '3–5 процесів, скільки годин на тиждень зекономите, вартість, строк і окупність у місяцях, включно з витратами на сервер і ШІ.'],
      ['Рішення за вами', 'План можна реалізувати зі мною або з іншим розробником. Якщо зі мною, сума аудиту зараховується в проєкт.'],
    ],
  },
  cases: {
    title: 'Приклад результату автоматизації: Brevi',
    items: [
      {
        company: 'Brevi',
        title: 'З Google-таблиць у власну систему з ШІ',
        text: 'Саме такі процеси аудит шукає першими: ті, що забирають найбільше годин.',
        rows: [
          ['КП, рахунок і завдання в цех окремо: 4 години', 'одна дія, 5–10 хвилин'],
          ['Замовлень тією ж командою з 2 менеджерів', '≈ +20 %'],
        ],
      },
    ],
  },
  price: {
    title: 'Вартість',
    from: '5 000 грн',
    amount: 5000,
    currency: 'UAH',
    note: 'Фіксована ціна. Оплата після погодження обсягу. Безкоштовна лише перша розмова на 30 хв.',
    includes: [
      '2 зустрічі по годині з вами і командою',
      'Письмовий план за 5 робочих днів',
      'Години економії, вартість, строк і окупність у місяцях',
      'Сума аудиту зараховується в проєкт',
    ],
  },
  faq: {
    title: 'Питання про аудит',
    items: [
      ['Що потрібно від нас?', '2 зустрічі по годині з вами і людьми, які роблять роботу, і приклади документів: рахунки, КП, таблиці.'],
      ['А якщо автоматизація не окупиться?', 'Так і напишу в плані. Не платите за ШІ там, де вистачить звичайної автоматизації.'],
      ['Можна аудит наявної системи або сайту?', 'Так. Ви отримуєте звіт з фактами і план, що виправити першим.'],
      ['Ви працюєте з невеликим бізнесом?', 'Так, саме з малим і середнім: виробництво, опт, торгівля, послуги.'],
    ],
  },
  cta: {
    title: 'Запишіться на безкоштовну розмову',
    lead: 'За 30 хвилин зрозуміємо, чи потрібен вам аудит і з яких процесів почати.',
  },
};

const en: ServiceContent = {
  slug: 'process-audit',
  meta: {
    title: 'Business process audit: where AI and automation save time — Vitaliy Tsiupin',
    description:
      'A $120 process audit: 2 one-hour meetings and a written plan in 5 working days with hours saved, cost, timeline and payback. The fee is credited to the project.',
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
    title: 'How the audit goes',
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
    title: 'Price',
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

export const processAudit = { uk, en };
