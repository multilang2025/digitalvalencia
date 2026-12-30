import { JsonLd } from './ui'
import { SITE, ORG_ID, WEBSITE_ID, articleDates, cardUrl } from '../data/seo'

const TYPES = {
  '/sobre-nosotros/': 'AboutPage', '/en/about/': 'AboutPage',
  '/presupuesto/': 'ContactPage', '/en/quote/': 'ContactPage',
  '/servicios/': 'CollectionPage', '/en/services/': 'CollectionPage',
  '/guias/': 'CollectionPage', '/en/guides/': 'CollectionPage',
  '/blog/': 'CollectionPage', '/casos-de-exito/': 'CollectionPage',
  '/eventos/': 'CollectionPage', '/en/events/': 'CollectionPage',
}

// WebPage node of a page, read from its metadata. It ties the page to the site, the agency, its breadcrumb and its image;
// Article, Service, Event and ItemList point back to it with mainEntityOfPage.
export default function PageJsonLd({ meta }) {
  const path = meta.alternates.canonical
  const url = SITE + path
  const home = path === '/' || path === '/en/'
  const type = TYPES[path] || (path.startsWith('/blog/temas/') && 'CollectionPage') || 'WebPage'
  const dates = articleDates(path)
  // Node this page is about: the Service, Article, Event or ItemList printed next to it.
  const main = /^\/(servicios|en\/services)\/./.test(path) ? 'service' : path.includes('/valencia-digital-summit/') ? 'event' : dates ? 'article' : type === 'CollectionPage' ? 'list' : null
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name: meta.title.absolute || meta.title,
        description: meta.description,
        inLanguage: path.startsWith('/en/') ? 'en' : 'es',
        isPartOf: { '@id': WEBSITE_ID },
        ...(home && { about: { '@id': ORG_ID } }),
        ...((type === 'AboutPage' || type === 'ContactPage') && { mainEntity: { '@id': ORG_ID } }),
        ...(main && { mainEntity: { '@id': `${url}#${main}` } }),
        ...(!home && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
        primaryImageOfPage: { '@type': 'ImageObject', url: cardUrl(path), width: 1200, height: 630 },
        ...(dates && { datePublished: dates.published, dateModified: dates.modified }),
      }}
    />
  )
}
