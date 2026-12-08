import type { ServiceLabels } from './types';
import type { Lang } from '../../pages';

// Shared words of the service page template. Texts of each service live in its own file.
export const labels: Record<Lang, ServiceLabels> = {
  uk: {
    home: 'Головна',
    crumbs: 'Навігаційний ланцюжок',
    services: 'Послуги',
    contact: 'Написати в Telegram',
    demo: 'Скріншоти адмінки з вигаданими демо-даними. Натисніть, щоб відкрити більший.',
    visit: 'Сайт компанії',
    others: 'Інші послуги',
    allPrices: 'Усі ціни',
  },
  en: {
    home: 'Home',
    crumbs: 'Breadcrumb',
    services: 'Services',
    contact: 'Message me on Telegram',
    demo: 'Admin screenshots with invented demo data. Click to open a larger one.',
    visit: 'Company website',
    others: 'Other services',
    allPrices: 'All prices',
  },
  ru: {
    home: 'Главная',
    crumbs: 'Навигационная цепочка',
    services: 'Услуги',
    contact: 'Написать в Telegram',
    demo: 'Скриншоты админки с вымышленными демо-данными. Нажмите, чтобы открыть больше.',
    visit: 'Сайт компании',
    others: 'Другие услуги',
    allPrices: 'Все цены',
  },
};
