// ES <-> EN page pairs (docs/03: translated slugs). Used for hreflang and the language switcher.
// Client components import this file, so it reads the small nav list, never services-en.js (that put every service text in the browser bundle).
// sitemap-pages.js fails the build if an English service is missing from the nav list.
import { NAV_SERVICES } from './nav-services'

export const PAIRS = [
  ['/', '/en/'],
  ['/servicios/', '/en/services/'],
  ['/presupuesto/', '/en/quote/'],
  ['/sobre-nosotros/', '/en/about/'],
  ['/aviso-legal/', '/en/legal-notice/'],
  ['/politica-de-privacidad/', '/en/privacy-policy/'],
  ['/politica-de-cookies/', '/en/cookie-policy/'],
  ['/mapa-del-sitio/', '/en/sitemap/'],
  ['/precios/precio-pagina-web-valencia/', '/en/pricing/website-cost-valencia/'],
  ['/ecosistema/ayudas-subvenciones/kit-digital/', '/en/ecosystem/grants/kit-digital/'],
  ['/eventos/', '/en/events/'],
  ['/eventos/valencia-digital-summit/', '/en/events/valencia-digital-summit/'],
  ['/ecosistema/startups-valencia/', '/en/ecosystem/startups-valencia/'],
  ['/ecosistema/aceleradoras/', '/en/ecosystem/accelerators/'],
  ['/ecosistema/ayudas-subvenciones/', '/en/ecosystem/grants/'],
  ['/guias/', '/en/guides/'],
  ['/guias/analitica-web/google-tag-manager/', '/en/guides/web-analytics/google-tag-manager/'],
  ['/guias/publicidad/google-ads/', '/en/guides/advertising/google-ads/'],
  ['/guias/seo/seo-local/', '/en/guides/seo/local-seo/'],
  ['/guias/seo/google-business-profile/', '/en/guides/seo/google-business-profile/'],
  ['/guias/web/core-web-vitals/', '/en/guides/web/core-web-vitals/'],
  ['/guias/analitica-web/ga4/', '/en/guides/web-analytics/ga4/'],
  ['/guias/tramites/certificado-digital-valencia/', '/en/guides/admin/digital-certificate-valencia/'],
  ...NAV_SERVICES.en.map(([href, , esSlug]) => [`/servicios/${esSlug}/`, href]),
]

export const langOf = (pathname = '/') => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es')

// Path of the same page in the other language; falls back to the other language's home.
export function altPath(pathname) {
  const l = langOf(pathname)
  const hit = PAIRS.find((p) => p[l === 'es' ? 0 : 1] === pathname)
  if (hit) return hit[l === 'es' ? 1 : 0]
  return l === 'es' ? '/en/' : '/'
}

// metadata.alternates for a page, given its Spanish path (always the first element of a pair).
export function hreflang(esPath) {
  const en = PAIRS.find((p) => p[0] === esPath)?.[1]
  return { 'es-ES': esPath, ...(en && { en }), 'x-default': esPath }
}
