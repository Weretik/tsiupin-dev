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
  { slug: 'call', title: 'Бесплатный созвон', short: 'Созвон', when: '30 мин', goal: 'Найти 2–3 процесса, которые стоит автоматизировать, и договориться об аудите.', templates: ['Заметки созвона', 'Сообщение после созвона'] },
  { slug: 'audit-prep', title: 'Подготовка к аудиту', short: 'Подготовка', when: 'за 2–3 дня', goal: 'Получить оплату, ответы на анкету и примеры документов до первой встречи.', templates: ['Анкета перед аудитом'] },
  { slug: 'meeting-1', title: 'Встреча 1: владелец', short: 'Встреча 1', when: '60 мин', goal: 'Карта бизнеса, цели, зарплаты ролей, кто решает и какой бюджет.' },
  { slug: 'meeting-2', title: 'Встреча 2: исполнители', short: 'Встреча 2', when: '60 мин, с экраном', goal: 'Увидеть 2–3 операции вживую и засечь время каждой.' },
  { slug: 'payback', title: 'Расчёт окупаемости', short: 'Окупаемость', when: 'день 3', goal: 'Перевести сэкономленные часы в гривны и месяцы окупаемости.', templates: ['Калькулятор'] },
  { slug: 'report', title: 'Отчёт аудита', short: 'Отчёт', when: '5 рабочих дней', goal: 'Письменный план: 3–5 процессов, часы, цена, срок, окупаемость; разбор 30 мин.', templates: ['Шаблон отчёта'] },
  { slug: 'offer', title: 'Первая автоматизация', short: 'Первая автоматизация', when: 'после разбора', goal: 'Один процесс, одна цена, одна дата старта; затем отчёт раз в месяц.', templates: ['Предложение'] },
];

export const reference: PlaybookPage[] = [
  { slug: 'consultation', title: 'Консультация без аудита', short: 'Консультация', when: '1–2 часа', goal: 'Разовый ответ на один вопрос за почасовую оплату.' },
  { slug: 'red-flags', title: 'Красные флаги', short: 'Красные флаги', when: 'всегда', goal: 'Когда отказаться или поставить условия.' },
  { slug: 'checklists', title: 'Чек-листы', short: 'Чек-листы', when: 'перед каждым шагом', goal: 'Короткая проверка перед созвоном, аудитом, отчётом и стартом работ.' },
];

export const allPages = [...steps, ...reference];
