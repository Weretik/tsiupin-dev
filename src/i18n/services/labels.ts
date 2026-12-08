import type { ServiceLabels } from './types';

// Shared words of the service page template. Texts of each service live in its own file.
export const labels: Record<'uk' | 'en', ServiceLabels> = {
  uk: {
    home: 'Головна',
    services: 'Послуги',
    contact: 'Написати в Telegram',
    demo: 'Скріншоти адмінки з вигаданими демо-даними. Натисніть, щоб відкрити більший.',
    visit: 'Сайт компанії',
    others: 'Інші послуги',
    allPrices: 'Як я працюю і ціни на головній',
  },
  en: {
    home: 'Home',
    services: 'Services',
    contact: 'Message me on Telegram',
    demo: 'Admin screenshots with invented demo data. Click to open a larger one.',
    visit: 'Company website',
    others: 'Other services',
    allPrices: 'How I work and prices on the home page',
  },
};
