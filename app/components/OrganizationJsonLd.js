import { OWNER } from '../data/legal'

// Site-wide entity data: Digital Valencia is a project of BeTranslated SL (one legal company, shared address).
// Owner data comes only from app/data/legal.js. Add `sameAs` only for social profiles Digital Valencia really owns.
const SITE = 'https://digitalvalencia.com/'

const parent = {
  '@type': 'Organization',
  '@id': 'https://betranslated.es/#organization',
  name: 'BeTranslated',
  legalName: OWNER.name,
  taxID: OWNER.nif,
  url: OWNER.groupUrl,
  email: OWNER.email,
  telephone: '+34962022222',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Calle del Doctor Ferran, 13',
    postalCode: '46021',
    addressLocality: 'Valencia',
    addressCountry: 'ES',
  },
}

const data = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}#organization`,
      name: 'Digital Valencia',
      url: SITE,
      description: 'Agencia de marketing digital en Valencia: te ayudamos en la transformación digital de tu empresa con SEO, web, publicidad y analítica.',
      parentOrganization: { '@id': parent['@id'] },
    },
    parent,
    {
      '@type': 'WebSite',
      '@id': `${SITE}#website`,
      url: SITE,
      name: 'Digital Valencia',
      inLanguage: ['es', 'en'],
      publisher: { '@id': `${SITE}#organization` },
    },
  ],
}

export default function OrganizationJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
