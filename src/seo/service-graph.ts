import type { Content } from '../i18n/types';
import type { ServiceContent, ServiceLabels } from '../i18n/services/model/types';
import { servicePath } from '../i18n/services/model/list';
import { pagePath } from '../i18n/pages';
import { personNode, personId, site } from './person';

/** JSON-LD graph of a service page: the service with its minimum price, breadcrumbs, the FAQ and the owner. */
export const serviceGraph = (t: Content, s: ServiceContent, l: ServiceLabels): object[] => {
  const url = site + servicePath(t.lang, s.slug);
  const home = t.lang === 'uk' ? `${site}/` : `${site}/en/`;
  return [
    personNode(t, home),
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: s.name,
      serviceType: s.serviceType,
      description: s.meta.description,
      url,
      inLanguage: t.lang,
      provider: { '@id': personId },
      areaServed: { '@type': 'Country', name: 'Ukraine' },
      offers: {
        '@type': 'Offer',
        url,
        priceSpecification: { '@type': 'PriceSpecification', minPrice: s.price.amount, priceCurrency: s.price.currency },
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: l.home, item: home },
        { '@type': 'ListItem', position: 2, name: l.services, item: site + pagePath(t.lang, 'services') },
        { '@type': 'ListItem', position: 3, name: s.name, item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: t.lang,
      mainEntity: s.faq.items.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];
};
