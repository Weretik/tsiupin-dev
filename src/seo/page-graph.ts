import type { Content, PageMeta } from '../i18n/types';
import { homePath } from '../i18n/pages';
import { personNode, site } from './person';

/** JSON-LD graph of an inner page (cases, prices, about, contact): the page, its breadcrumbs and the owner. */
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
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.lang === 'uk' ? 'Головна' : 'Home', item: home },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    },
  ];
};
