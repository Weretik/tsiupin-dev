import type { Content } from '../i18n/types';
import { contacts } from '../data/contacts';
import { serviceFor, servicesFor, servicePath } from '../i18n/services/model/list';
import { homePath, langs } from '../i18n/pages';
import { personNode, personId, site, ukHome } from './person';
import { ogDefaultPath } from './og-image';

/** JSON-LD graph of the home page: the owner, his service with the audit offer, the FAQ and the website. */
export const homeGraph = (t: Content): object[] => {
  const canonical = site + homePath(t.lang);
  const audit = serviceFor(t.lang, 'process-audit').price;
  return [
    personNode(t, canonical),
    {
      '@type': 'ProfessionalService',
      '@id': `${canonical}#service`,
      name: t.meta.title,
      description: t.meta.description,
      url: canonical,
      image: `${site}${ogDefaultPath}`,
      telephone: contacts.phone,
      email: contacts.email,
      areaServed: { '@type': 'Country', name: 'Ukraine' },
      address: { '@type': 'PostalAddress', addressCountry: 'UA' },
      availableLanguage: [...langs],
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
        price: String(audit.amount),
        priceCurrency: audit.currency,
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
      inLanguage: [...langs],
    },
  ];
};
