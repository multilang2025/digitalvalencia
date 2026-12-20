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
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE}#organization`,
      name: 'Digital Valencia',
      url: SITE,
      logo: `${SITE}brand/logo-stacked.svg`,
      image: `${SITE}brand/logo-stacked.svg`,
      description: 'Agencia SEO y de marketing digital en Valencia: SEO, SEO para IA, Google Ads y analítica web para empresas.',
      email: OWNER.email,
      telephone: '+34962022222',
      address: parent.address,
      areaServed: { '@type': 'City', name: 'Valencia' },
      knowsLanguage: ['es', 'en', 'fr', 'nl'],
      knowsAbout: ['SEO', 'SEO para IA (GEO)', 'Google Ads', 'Analítica web', 'SEO internacional'],
      contactPoint: [
        { '@type': 'ContactPoint', contactType: 'customer service', email: OWNER.email, telephone: '+34962022222', availableLanguage: ['es', 'en'] },
      ],
      founder: { '@id': `${SITE}#mike-bastin` },
      parentOrganization: { '@id': parent['@id'] },
    },
    {
      '@type': 'Person',
      '@id': `${SITE}#mike-bastin`,
      name: 'Mike Bastin',
      url: 'https://mikebastin.com/',
      jobTitle: 'Fundador de BeTranslated',
      worksFor: { '@id': parent['@id'] },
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
