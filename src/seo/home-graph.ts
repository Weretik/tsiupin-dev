import type { Content } from '../i18n/types';
import { contacts } from '../data/contacts';
import { servicesFor, servicePath } from '../i18n/services/model/list';
import { personNode, personId, site, ukHome } from './person';

/** JSON-LD graph of the home page: the owner, his service with the audit offer, the FAQ and the website. */
export const homeGraph = (t: Content): object[] => {
  const canonical = t.lang === 'uk' ? ukHome : `${site}/en/`;
  return [
    personNode(t, canonical),
    {
      '@type': 'ProfessionalService',
      '@id': `${canonical}#service`,
      name: t.meta.title,
      description: t.meta.description,
      url: canonical,
      image: `${site}/og.jpg`,
      telephone: contacts.phone,
      email: contacts.email,
      areaServed: { '@type': 'Country', name: 'Ukraine' },
      availableLanguage: ['uk', 'en'],
      founder: { '@id': personId },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: t.nav.services,
        itemListElement: servicesFor(t.lang).map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.name, url: site + servicePath(t.lang, s.slug) },
        })),
      },
      makesOffer: {
        '@type': 'Offer',
        name: t.offer.title,
        price: t.lang === 'uk' ? '5000' : '120',
        priceCurrency: t.lang === 'uk' ? 'UAH' : 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      inLanguage: t.lang,
      mainEntity: t.faq.items.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@type': 'WebSite',
      '@id': `${ukHome}#website`,
      url: ukHome,
      name: 'tsiupin.dev',
      inLanguage: ['uk', 'en'],
    },
  ];
};
