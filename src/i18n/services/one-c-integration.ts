import type { ServiceContent } from './types';

// Facts are the Class Kedr system (KedrStore: 1C import, orders to 1C through the outbox, scheduled tasks) and the
// Kedr case on the home page. Prices match /formats («Інтеграція з 1С»).
const uk: ServiceContent = {
  slug: '1c-integration',
  meta: {
    title: 'Інтеграція сайту і CRM з 1С: товари, ціни, залишки, замовлення — Віталій Цюпін',
    description:
      'Інтегрую сайт, CRM і мобільний застосунок з 1С: товари, ціни й залишки приходять автоматично, замовлення йдуть в 1С кожні 5 хвилин. Кейс Class Kedr. Від 29 000 грн.',
  },
  name: 'Інтеграція з 1С',
  serviceType: 'Інтеграція сайту і CRM з 1С',
  audience: 'Для оптових і торгових компаній, які працюють в 1С',
  h1: 'Інтеграція сайту і CRM з 1С: дані вводять один раз',
  lead: 'Товари, ціни й залишки з 1С самі з’являються на сайті і в CRM, а замовлення менеджерів самі потрапляють в 1С з номером документа.',
  problem: {
    title: 'Знайомо?',
    items: [
      'Ціни і залишки на сайті оновлюють руками, і вони розходяться з 1С.',
      'Замовлення з сайту чи від менеджера на виїзді передруковують в 1С.',
      'Ніхто не знає, чи дійшло замовлення в 1С, поки не перевірить вручну.',
      'Стара програма прив’язана до 1С, і переходити страшно: «все зламається».',
    ],
  },
  how: {
    title: 'Як я підключаю 1С',
    steps: [
      ['Товари, категорії, ціни і залишки з 1С', 'Система забирає їх за розкладом, який адміністратор змінює сам. Якщо 1С віддасть неповні дані, система не видалить разом більшу частину каталогу.'],
      ['Замовлення в 1С з номером документа', 'Замовлення з адмінки, мобільного застосунку чи сайту йде в 1С; менеджер бачить номер документа або причину відмови.'],
      ['Збій не губить замовлення', 'Якщо 1С недоступна, система повторює спроби сама, а після останньої надсилає сповіщення в Telegram. Повторити можна однією кнопкою.'],
      ['Стара програма працює, поки нова не перевірена', 'Переносимо поетапно, на ваших реальних даних.'],
    ],
  },
  cases: {
    title: 'Кейс: Class Kedr, дверна фурнітура оптом',
    items: [
      {
        company: 'Class Kedr',
        title: 'Сайт, адмінка і мобільний застосунок, з’єднані з 1С',
        text: 'Нова платформа замість застарілої десктоп-програми. Щодня в ній працюють 3 керівники і 5–7 менеджерів.',
        rows: [
          ['Товари, ціни й продажі в 1С', 'синхронізуються автоматично'],
          ['Залишки на сайті', 'з 1С двічі на день, ціни щотижня, за розкладом'],
          ['Замовлення менеджерів', 'в 1С кожні 5 хвилин, з номером документа'],
          ['Збій зв’язку з 1С', 'повтор спроб і сповіщення в Telegram'],
        ],
      },
    ],
  },
  price: {
    title: 'Вартість',
    from: 'від 29 000 грн',
    amount: 29000,
    currency: 'UAH',
    note: 'Інтеграція з 1С: товари, ціни, замовлення. Точну суму фіксую після розмови, коли видно вашу конфігурацію 1С.',
    includes: [
      'Обмін товарами, цінами і залишками за розкладом',
      'Передача замовлень в 1С з номером документа',
      'Повтор спроб і сповіщення в Telegram при збої',
      '30 днів безкоштовного виправлення помилок після здачі етапу',
    ],
  },
  faq: {
    title: 'Питання про інтеграцію з 1С',
    items: [
      ['Треба міняти 1С?', 'Ні. 1С лишається обліковою системою, сайт і CRM беруть дані з неї і віддають їй замовлення.'],
      ['Як часто оновлюються ціни і залишки?', 'За розкладом, який ви змінюєте самі. У Class Kedr залишки оновлюються двічі на день, ціни щотижня, замовлення йдуть кожні 5 хвилин.'],
      ['Що буде, якщо 1С недоступна?', 'Замовлення чекає в черзі, система повторює спроби, а після останньої надсилає сповіщення в Telegram. Нічого не губиться.'],
      ['Можна підключити мобільний застосунок?', 'Так. У Class Kedr менеджери на виїзді оформлюють замовлення в застосунку, і воно йде в 1С так само, як з адмінки.'],
    ],
  },
  cta: {
    title: 'Розкажіть, що зараз передруковують в 1С',
    lead: 'Перша розмова на 30 хвилин безкоштовна: скажу, що можна з’єднати першим і скільки це коштуватиме.',
  },
};

const en: ServiceContent = {
  slug: '1c-integration',
  meta: {
    title: '1C integration for websites and CRM: products, prices, stock, orders — Vitaliy Tsiupin',
    description:
      'I connect websites, CRMs and mobile apps to 1C: products, prices and stock arrive automatically, orders go to 1C every 5 minutes. Class Kedr case. From $700.',
  },
  name: '1C integration',
  serviceType: '1C integration for websites and CRM',
  audience: 'For wholesale and trading companies that work in 1C',
  h1: '1C integration for websites and CRM: enter data once',
  lead: 'Products, prices and stock from 1C appear on the website and in the CRM by themselves, and managers’ orders reach 1C with a document number.',
  problem: {
    title: 'Sounds familiar?',
    items: [
      'Prices and stock on the website are updated by hand and drift away from 1C.',
      'Orders from the website or from a field manager are retyped into 1C.',
      'Nobody knows whether an order reached 1C until someone checks by hand.',
      'The old software is tied to 1C, and moving off it feels risky: “everything will break”.',
    ],
  },
  how: {
    title: 'How I connect 1C',
    steps: [
      ['Products, categories, prices and stock from 1C', 'The system pulls them on a schedule the admin changes in the admin panel. If 1C returns partial data, the system will not delete most of the catalog at once.'],
      ['Orders to 1C with a document number', 'An order from the admin panel, the mobile app or the website goes to 1C; the manager sees the document number or the reason for a rejection.'],
      ['A failure does not lose an order', 'If 1C is down, the system retries by itself and sends a Telegram alert after the last attempt. A manager can resend with one button.'],
      ['The old software keeps working until the new part is proven', 'We move step by step, on your real data.'],
    ],
  },
  cases: {
    title: 'Case: Class Kedr, wholesale door hardware',
    items: [
      {
        company: 'Class Kedr',
        title: 'A website, an admin panel and a mobile app connected to 1C',
        text: 'A new platform in place of outdated desktop software. 3 directors and 5–7 managers work in it every day.',
        rows: [
          ['Products, prices and sales in 1C', 'synced automatically'],
          ['Stock on the website', 'from 1C twice a day, prices weekly, on a schedule'],
          ['Managers’ orders', 'to 1C every 5 minutes, with a document number'],
          ['Lost connection to 1C', 'retries and a Telegram alert'],
        ],
      },
    ],
  },
  price: {
    title: 'Price',
    from: 'from $700',
    amount: 700,
    currency: 'USD',
    note: '1C integration: products, prices, orders. I fix the exact amount after a call, once I see your 1C setup.',
    includes: [
      'Products, prices and stock exchanged on a schedule',
      'Orders sent to 1C with a document number',
      'Retries and a Telegram alert on failure',
      '30 days of free bug fixes after each stage',
    ],
  },
  faq: {
    title: 'Questions about 1C integration',
    items: [
      ['Do we have to replace 1C?', 'No. 1C stays the accounting system; the website and the CRM take data from it and send orders back.'],
      ['How often are prices and stock updated?', 'On a schedule you change yourself. At Class Kedr stock updates twice a day, prices weekly, and orders go every 5 minutes.'],
      ['What if 1C is down?', 'The order waits in a queue, the system retries, and after the last attempt it sends a Telegram alert. Nothing is lost.'],
      ['Can a mobile app be connected too?', 'Yes. At Class Kedr field managers place orders in the app, and they reach 1C the same way as from the admin panel.'],
    ],
  },
  cta: {
    title: 'Tell me what gets retyped into 1C now',
    lead: 'The first 30-minute call is free: I tell you what to connect first and what it will cost.',
  },
};

export const oneCIntegration = { uk, en };
