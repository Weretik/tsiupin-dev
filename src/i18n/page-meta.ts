import type { Lang } from './pages';
import type { PageMeta } from './types';

/** A page with its own intro block: H1 and lead under the menu. */
type WithIntro = PageMeta & { h1: string; lead: string };

/** Search title and description of each inner page; the services hub and the prices page have their own H1 and lead. */
export interface PagesMeta {
  services: WithIntro;
  cases: PageMeta;
  prices: WithIntro;
  about: PageMeta;
  contact: PageMeta;
}

export const pageMeta: Record<Lang, PagesMeta> = {
  uk: {
    services: {
      title: 'Послуги: автоматизація з ШІ, CRM, сайти — Віталій Цюпін',
      description: 'Автоматизація бізнес-процесів з ШІ, система обліку і CRM на замовлення, сайт-каталог під SEO і аудит процесів: що входить, кейси з цифрами і ціни від.',
      h1: 'Послуги з автоматизації бізнесу і розробки систем',
      lead: 'Чотири напрями для виробництв і торгових компаній. Можна почати з аудиту або одразу з однієї автоматизації.',
    },
    cases: {
      title: 'Кейси автоматизації бізнесу з ШІ: Brevi і Class Kedr',
      description: 'Кейси автоматизації: у виробника спецодягу КП за 5–10 хвилин замість 4 годин і ≈ +20 % замовлень, у Class Kedr 85 → 417 сторінок у Google, PageSpeed 100.',
    },
    prices: {
      title: 'Ціни на автоматизацію бізнес-процесів і ШІ — Віталій Цюпін',
      description: 'Скільки коштує автоматизація: перша розмова безкоштовно, аудит 5 000 грн з планом за 5 робочих днів, перший результат за тиждень від 8 000 грн, далі оплата блоками.',
      h1: 'Ціни на автоматизацію і впровадження ШІ',
      lead: 'Не треба платити все одразу: ціну кожного тижневого блоку фіксую до старту, і ви платите за кожен окремо. Починаємо з безкоштовної розмови на 30 хвилин.',
    },
    about: {
      title: 'Про мене: розробник бізнес-систем — Віталій Цюпін',
      description: 'Розробник бізнес-систем і інтегратор ШІ: .NET, React, моделі ШІ. Як проходить робота: розмова, аудит, перша робоча версія за 3–5 робочих днів, підтримка.',
    },
    contact: {
      title: 'Контакти: Telegram, телефон, e-mail — Віталій Цюпін',
      description: 'Напишіть у Telegram або зателефонуйте: розкажіть, що забирає час у вашій команді, і отримайте безкоштовну розмову на 30 хвилин.',
    },
  },
  en: {
    services: {
      title: 'Services: AI automation, CRM, websites — Vitaliy Tsiupin',
      description: 'AI business process automation, a custom accounting system and CRM, an SEO catalog website and a process audit: what is included, cases with numbers and prices.',
      h1: 'Business automation and system development services',
      lead: 'Four directions for manufacturers and trading companies. Start with an audit or straight away with one automation.',
    },
    cases: {
      title: 'Business automation case studies: Brevi, Class Kedr',
      description: 'Case studies: a workwear manufacturer prices a quote in 5–10 minutes instead of 4 hours with ≈ +20 % orders; Class Kedr grew from 85 to 417 pages in Google.',
    },
    prices: {
      title: 'Business automation and AI prices — Vitaliy Tsiupin',
      description: 'What automation costs: a free first call, a $120 process audit with a plan in 5 working days, a first result in one week from $200, then payment in blocks.',
      h1: 'Prices for automation and AI integration',
      lead: 'No need to pay everything at once: each weekly block has a fixed price agreed before the start, and you pay for each one separately. We start with a free 30-minute call.',
    },
    about: {
      title: 'About Vitaliy Tsiupin, business systems developer',
      description: 'Business systems developer and AI integrator: .NET, React, AI models. How the work goes: a call, an audit, the first working version in 3–5 working days, support.',
    },
    contact: {
      title: 'Contact: Telegram, phone, e-mail — Vitaliy Tsiupin',
      description: 'Message me on Telegram or call: tell me what takes your team’s time and get a free 30-minute call.',
    },
  },
  ru: {
    services: {
      title: 'Услуги: автоматизация с ИИ, CRM, сайты — Виталий Цюпин',
      description: 'Автоматизация бизнес-процессов с ИИ, система учёта и CRM на заказ, сайт-каталог под SEO и аудит процессов: что входит, кейсы с цифрами и цены от.',
      h1: 'Услуги по автоматизации бизнеса и разработке систем',
      lead: 'Четыре направления для производств и торговых компаний. Можно начать с аудита или сразу с одной автоматизации.',
    },
    cases: {
      title: 'Кейсы автоматизации бизнеса с ИИ: Brevi и Class Kedr',
      description: 'Кейсы автоматизации: у производителя спецодежды КП за 5–10 минут вместо 4 часов и ≈ +20 % заказов, у Class Kedr 85 → 417 страниц в Google, PageSpeed 100.',
    },
    prices: {
      title: 'Цены на автоматизацию бизнес-процессов и ИИ — Виталий Цюпин',
      description: 'Сколько стоит автоматизация: первый разговор бесплатно, аудит 5 000 грн с планом за 5 рабочих дней, первый результат за неделю от 8 000 грн, дальше оплата блоками.',
      h1: 'Цены на автоматизацию и внедрение ИИ',
      lead: 'Не нужно платить всё сразу: цену каждого недельного блока фиксирую до старта, и вы платите за каждый отдельно. Начинаем с бесплатного разговора на 30 минут.',
    },
    about: {
      title: 'Обо мне: разработчик бизнес-систем — Виталий Цюпин',
      description: 'Разработчик бизнес-систем и интегратор ИИ: .NET, React, модели ИИ. Как проходит работа: разговор, аудит, первая рабочая версия за 3–5 рабочих дней, поддержка.',
    },
    contact: {
      title: 'Контакты: Telegram, телефон, e-mail — Виталий Цюпин',
      description: 'Напишите в Telegram или позвоните: расскажите, что отнимает время у вашей команды, и получите бесплатный разговор на 30 минут.',
    },
  },
};
