import type { Content, PageMeta } from '../i18n/types';
import { homePath } from '../i18n/pages';
import { servicesFor, servicePath } from '../i18n/services/model/list';
import { labels } from '../i18n/services/model/labels';
import { personNode, site } from './person';

/** JSON-LD graph of an inner page: the page, its breadcrumbs, the owner, and on the services hub the list of services. */
export const pageGraph = (t: Content, meta: PageMeta, name: string, path: string): object[] => {
  const url = site + path;
  const home = site + homePath(t.lang);
  return [
    personNode(t, home),
    {
      '@type': path.includes('/about/') ? 'AboutPage' : path.includes('/contact/') ? 'ContactPage' : 'WebPage',
      '@id': `${url}#page`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: t.lang,
      about: { '@id': `${site}/#person` },
    },
    ...(path.endsWith('/services/')
      ? [
          {
            '@type': 'ItemList',
            '@id': `${url}#services`,
            itemListElement: servicesFor(t.lang).map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.name,
              url: site + servicePath(t.lang, s.slug),
            })),
          },
        ]
      : []),
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: labels[t.lang].home, item: home },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    },
  ];
};
