// Shared SEO layer: absolute URLs, article dates and the social metadata of every page.
import { cardFor } from './og-cards'
import { ogSize } from '../og-size'
import INDEX from './content-index.json'

export const SITE = 'https://digitalvalencia.com'
export const ORG_ID = `${SITE}/#organization`
export const PERSON_ID = `${SITE}/#mike-bastin`
export const WEBSITE_ID = `${SITE}/#website`

export const MODIFIED = '2026-12-24'

// Pages marked up as articles -> date first published (git history).
const PUBLISHED = {
  '/ecosistema/aceleradoras/': '2026-12-20',
  '/ecosistema/ayudas-subvenciones/': '2026-12-20',
  '/ecosistema/ayudas-subvenciones/kit-digital/': '2026-12-18',
  '/ecosistema/startups-valencia/': '2026-12-18',
  '/guias/analitica-web/ga4/': '2026-12-20',
  '/guias/analitica-web/google-tag-manager/': '2026-12-18',
  '/guias/marketing/marca-blanca/': '2026-12-21',
  '/guias/publicidad/google-ads/': '2026-12-18',
  '/guias/seo/google-business-profile/': '2026-12-20',
  '/guias/seo/seo-local/': '2026-12-20',
  '/guias/tramites/certificado-digital-valencia/': '2026-12-21',
  '/guias/web/core-web-vitals/': '2026-12-20',
  '/precios/precio-pagina-web-valencia/': '2026-12-18',
  '/en/ecosystem/accelerators/': '2026-12-20',
  '/en/ecosystem/grants/': '2026-12-20',
  '/en/ecosystem/grants/kit-digital/': '2026-12-20',
  '/en/ecosystem/startups-valencia/': '2026-12-20',
  '/en/guides/admin/digital-certificate-valencia/': '2026-12-21',
  '/en/guides/advertising/google-ads/': '2026-12-20',
  '/en/guides/remote-work/digital-nomad-valencia/': '2026-12-21',
  '/en/guides/seo/google-business-profile/': '2026-12-20',
  '/en/guides/seo/local-seo/': '2026-12-20',
  '/en/guides/web-analytics/ga4/': '2026-12-20',
  '/en/guides/web-analytics/google-tag-manager/': '2026-12-20',
  '/en/guides/web/core-web-vitals/': '2026-12-20',
  '/en/pricing/website-cost-valencia/': '2026-12-20',
}

// Google asks for a full ISO date-time with its offset (+01:00 is Valencia in winter, +02:00 in summer).
const at = (day) => `${day}T09:00:00${day.slice(5) > '03-28' && day.slice(5) < '10-25' ? '+02:00' : '+01:00'}`

// { published, modified } of an article page, or null for any other page.
export function articleDates(path) {
  const moved = INDEX[path]
  if (moved?.type === 'post') return { published: at(moved.published), modified: at(moved.modified || moved.published) }
  const published = PUBLISHED[path]
  return published ? { published: at(published), modified: at(published > MODIFIED ? published : MODIFIED) } : null
}

export const cardUrl = (path) => SITE + cardFor(path).url

// Page metadata + complete Open Graph and X cards, derived from the page's own title, description, canonical and hreflang.
export function pageMeta(meta) {
  const path = meta.alternates.canonical
  const en = path.startsWith('/en/')
  const title = meta.title.absolute || meta.title
  const card = cardFor(path)
  const dates = articleDates(path)
  const image = { url: card.url, ...ogSize, type: 'image/jpeg', alt: `${card.title}. ${card.kicker}` }
  const translated = Boolean(meta.alternates.languages?.en)
  return {
    ...meta,
    openGraph: {
      type: dates ? 'article' : 'website',
      siteName: 'Digital Valencia',
      locale: en ? 'en_GB' : 'es_ES',
      ...(translated && { alternateLocale: en ? 'es_ES' : 'en_GB' }),
      url: path,
      title,
      description: meta.description,
      images: [image],
      ...(dates && { publishedTime: dates.published, modifiedTime: dates.modified, authors: ['https://mikebastin.com/'] }),
    },
    twitter: { card: 'summary_large_image', title, description: meta.description, images: [{ url: card.url, alt: image.alt }] },
  }
}

// "Desde" tariff (app/data/pricing.js) as an Offer; `month` for a monthly one. Development tariffs exclude VAT.
export function fromOffer(from, pricingPath, unit) {
  return {
    '@type': 'Offer',
    url: SITE + pricingPath,
    priceCurrency: 'EUR',
    priceSpecification: {
      '@type': unit ? 'UnitPriceSpecification' : 'PriceSpecification',
      minPrice: from,
      priceCurrency: 'EUR',
      ...(unit ? { unitCode: 'MON' } : { valueAddedTaxIncluded: false }),
    },
  }
}
