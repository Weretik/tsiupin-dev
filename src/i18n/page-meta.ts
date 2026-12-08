import type { Lang } from './pages';
import type { PageMeta } from './types';

/** Search title and description of each inner page; the prices page also has its own H1 and lead. */
export interface PagesMeta {
  cases: PageMeta;
  prices: PageMeta & { h1: string; lead: string };
  about: PageMeta;
  contact: PageMeta;
}

export const pageMeta: Record<Lang, PagesMeta> = {
  uk: {
    cases: {
      title: 'Кейси автоматизації бізнесу: Brevi і Class Kedr — Віталій Цюпін',
      description: 'Кейси автоматизації і розробки систем: у виробника спецодягу КП за 5–10 хвилин замість 4 годин і ≈ +20 % замовлень, у Class Kedr 85 → 417 сторінок у Google і PageSpeed 100.',
    },
    prices: {
      title: 'Ціни на автоматизацію бізнес-процесів і впровадження ШІ — Віталій Цюпін',
      description: 'Скільки коштує автоматизація: перша розмова безкоштовно, аудит процесів 5 000 грн з планом за 5 робочих днів, перша автоматизація від 25 000 грн з фіксованою ціною за етап.',
      h1: 'Ціни на автоматизацію і впровадження ШІ',
      lead: 'Ціна фіксується за етап до старту, без погодинного «лічильника». Починаємо з безкоштовної розмови на 30 хвилин.',
    },
    about: {
      title: 'Про мене і як я працюю — Віталій Цюпін, розробник бізнес-систем',
      description: 'Розробник бізнес-систем і інтегратор ШІ: .NET, React, моделі ШІ. Як проходить робота: безкоштовна розмова, аудит, перша робоча версія за 3–5 робочих днів, підтримка.',
    },
    contact: {
      title: 'Контакти: Telegram, телефон, e-mail — Віталій Цюпін',
      description: 'Напишіть у Telegram або зателефонуйте: розкажіть, що забирає час у вашій команді, і отримайте безкоштовну розмову на 30 хвилин.',
    },
  },
  en: {
    cases: {
      title: 'Business automation case studies: Brevi and Class Kedr — Vitaliy Tsiupin',
      description: 'Automation and system case studies: a workwear manufacturer prices an offer in 5–10 minutes instead of 4 hours with ≈ +20 % orders; Class Kedr went from 85 to 417 pages in Google with PageSpeed 100.',
    },
    prices: {
      title: 'Prices for business process automation and AI integration — Vitaliy Tsiupin',
      description: 'What automation costs: a free first call, a $120 process audit with a plan in 5 working days, and the first automation from $600 at a fixed price per stage.',
      h1: 'Prices for automation and AI integration',
      lead: 'The price is fixed per stage before the start, with no hourly meter. We start with a free 30-minute call.',
    },
    about: {
      title: 'About me and how I work — Vitaliy Tsiupin, business systems developer',
      description: 'Business systems developer and AI integrator: .NET, React, AI models. How the work goes: a free call, an audit, the first working version in 3–5 working days, support.',
    },
    contact: {
      title: 'Contact: Telegram, phone, e-mail — Vitaliy Tsiupin',
      description: 'Message me on Telegram or call: tell me what takes your team’s time and get a free 30-minute call.',
    },
  },
};
