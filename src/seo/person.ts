import type { Content } from '../i18n/types';
import { contacts } from '../data/contacts';

export const site = 'https://tsiupin.dev';
export const ukHome = `${site}/`;
export const personId = `${ukHome}#person`;

/** The owner as a JSON-LD Person; every page's graph includes it so `provider` and `founder` resolve. */
export const personNode = (t: Content, url: string) => ({
  '@type': 'Person',
  '@id': personId,
  name: t.about.photoAlt,
  jobTitle: t.lang === 'uk' ? 'Розробник бізнес-систем і інтегратор ШІ' : 'AI Automation & Integration Engineer',
  image: `${site}/vitaliy.webp`,
  url,
  email: contacts.email,
  telephone: contacts.phone,
  sameAs: [contacts.linkedin, contacts.github, `https://t.me/${contacts.telegram}`],
  knowsAbout: ['.NET', 'React', 'AI integration', 'Business process automation', 'CRM', 'Technical SEO'],
});
