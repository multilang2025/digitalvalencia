import { imageUrl } from '../data/images'
import { OWNER } from '../data/legal'
import { SEO_FROM, eur, eurEn } from '../data/pricing'
import { JsonLd } from './ui'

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
    addressRegion: 'Comunitat Valenciana',
    addressCountry: 'ES',
  },
}

const TEXT = {
  es: {
    description: 'Agencia SEO y de marketing digital en Valencia: SEO, SEO para IA, Google Ads y analítica web para empresas.',
    knowsAbout: ['SEO', 'SEO local', 'SEO técnico', 'SEO para IA (GEO)', 'SEO internacional', 'Google Ads', 'Analítica web', 'Diseño web', 'Automatización de procesos'],
    jobTitle: 'Fundador de BeTranslated',
    about: 'sobre-nosotros/',
    priceRange: `SEO desde ${eur(SEO_FROM[0])} al mes`,
  },
  en: {
    description: 'SEO and digital marketing agency in Valencia, Spain: SEO, SEO for AI, Google Ads and web analytics for businesses.',
    knowsAbout: ['SEO', 'Local SEO', 'Technical SEO', 'SEO for AI (GEO)', 'International SEO', 'Google Ads', 'Web analytics', 'Web design', 'Process automation'],
    jobTitle: 'Founder of BeTranslated',
    about: 'en/about/',
    priceRange: `SEO from ${eurEn(SEO_FROM[0])} a month`,
  },
}

const graph = (t) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE}#organization`,
      name: 'Digital Valencia',
      url: SITE,
      legalName: OWNER.name,
      taxID: OWNER.nif,
      logo: { '@type': 'ImageObject', '@id': `${SITE}#logo`, url: `${SITE}brand/logo-square.png`, width: 512, height: 512, caption: 'Digital Valencia' },
      image: { '@id': `${SITE}#logo` },
      description: t.description,
      priceRange: t.priceRange,
      email: OWNER.email,
      telephone: '+34962022222',
      address: parent.address,
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '18:00' },
      areaServed: { '@type': 'City', name: 'Valencia', sameAs: 'https://www.wikidata.org/wiki/Q8818' },
      knowsLanguage: ['es', 'en', 'fr', 'nl'],
      knowsAbout: t.knowsAbout,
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
      image: SITE.replace(/\/$/, '') + imageUrl('mike-bastin', 389),
      jobTitle: t.jobTitle,
      mainEntityOfPage: `${SITE}${t.about}`,
      knowsAbout: t.knowsAbout.slice(0, 5),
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
})

export default function OrganizationJsonLd({ lang = 'es' }) {
  return <JsonLd data={graph(TEXT[lang])} />
}
