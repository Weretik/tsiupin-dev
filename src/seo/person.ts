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
  // The same person in every language, so search engines join the three spellings into one entity.
  alternateName: ['Віталій Цюпін', 'Vitaliy Tsiupin', 'Виталий Цюпин'].filter((n) => n !== t.about.photoAlt),
  jobTitle: t.person.jobTitle,
  image: `${site}/vitaliy.webp`,
  url,
  email: contacts.email,
  telephone: contacts.phone,
  sameAs: [contacts.linkedin, contacts.github, `https://t.me/${contacts.telegram}`],
  knowsAbout: ['.NET', 'React', 'AI integration', 'Business process automation', 'CRM', 'Technical SEO'],
});
