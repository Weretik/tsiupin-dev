/** Pages of the hidden /playbook section: the audit steps in order, then reference pages. Text is in ./playbook/<slug>.md. */
export interface PlaybookPage {
  slug: string;
  title: string;
  /** Short label for the side menu. */
  short: string;
  /** When or how long. */
  when: string;
  /** What the step must produce. */
  goal: string;
  /** Ready texts on the page. */
  templates?: string[];
}

export const steps: PlaybookPage[] = [
  { slug: 'call', title: 'Безкоштовна розмова', short: 'Розмова', when: '30 хв', goal: 'Знайти 2–3 процеси, які варто автоматизувати, і домовитися про аудит.', templates: ['Нотатки дзвінка', 'Повідомлення після дзвінка'] },
  { slug: 'audit-prep', title: 'Підготовка до аудиту', short: 'Підготовка', when: 'за 2–3 дні', goal: 'Отримати оплату, відповіді на анкету і приклади документів до першої зустрічі.', templates: ['Анкета перед аудитом'] },
  { slug: 'meeting-1', title: 'Зустріч 1: власник', short: 'Зустріч 1', when: '60 хв', goal: 'Карта бізнесу, цілі, зарплати ролей, хто вирішує і який бюджет.' },
  { slug: 'meeting-2', title: 'Зустріч 2: виконавці', short: 'Зустріч 2', when: '60 хв, з екраном', goal: 'Побачити 2–3 операції наживо і засікти час кожної.' },
  { slug: 'payback', title: 'Розрахунок окупності', short: 'Окупність', when: 'день 3', goal: 'Перевести зекономлені години в гривні та місяці окупності.', templates: ['Калькулятор'] },
  { slug: 'report', title: 'Звіт аудиту', short: 'Звіт', when: '5 робочих днів', goal: 'Письмовий план: 3–5 процесів, години, ціна, строк, окупність; розбір 30 хв.', templates: ['Шаблон звіту'] },
  { slug: 'offer', title: 'Перша автоматизація', short: 'Перша автоматизація', when: 'після розбору', goal: 'Один процес, одна ціна, одна дата старту; далі звіт раз на місяць.', templates: ['Пропозиція'] },
];

export const reference: PlaybookPage[] = [
  { slug: 'consultation', title: 'Консультація без аудиту', short: 'Консультація', when: '1–2 години', goal: 'Разова відповідь на одне питання з погодинною оплатою.' },
  { slug: 'red-flags', title: 'Червоні прапорці', short: 'Червоні прапорці', when: 'завжди', goal: 'Коли відмовитися або поставити умови.' },
  { slug: 'checklists', title: 'Чек-листи', short: 'Чек-листи', when: 'перед кожним кроком', goal: 'Коротка перевірка перед розмовою, аудитом, звітом і стартом робіт.' },
];

export const allPages = [...steps, ...reference];
