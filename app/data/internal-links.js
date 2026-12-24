// Internal link map for service pages, keyed by the Spanish slug (both languages use it).
// Every service must get links from at least two other services: check before adding or removing one.
// Links inside the copy are written in the data files as [text](/path/).
import { bySlug } from './services'
import { SERVICES_EN } from './services-en'
import { GUIDES } from './guides'

export const RELATED = {
  'seo-valencia': ['seo-local-valencia', 'seo-tecnico', 'seo-para-ia-geo', 'marketing-contenidos-valencia'],
  'seo-tecnico': ['seo-valencia', 'analitica-web-valencia', 'seo-internacional', 'diseno-web-valencia'],
  'seo-para-ia-geo': ['seo-valencia', 'marketing-contenidos-valencia', 'seo-tecnico', 'seo-internacional'],
  'seo-internacional': ['seo-tecnico', 'seo-para-ia-geo', 'marketing-contenidos-valencia', 'google-ads-valencia'],
  'seo-local-valencia': ['seo-valencia', 'google-ads-valencia', 'redes-sociales-valencia', 'diseno-web-valencia'],
  'google-ads-valencia': ['agencia-publicidad-valencia', 'generacion-leads-valencia', 'analitica-web-valencia', 'seo-valencia'],
  'agencia-publicidad-valencia': ['google-ads-valencia', 'redes-sociales-valencia', 'generacion-leads-valencia', 'analitica-web-valencia'],
  'analitica-web-valencia': ['google-ads-valencia', 'consultoria-marketing-digital-valencia', 'seo-tecnico', 'email-marketing-valencia'],
  'consultoria-ia-valencia': ['automatizacion-de-procesos', 'consultoria-transformacion-digital', 'desarrollo-software-a-medida-valencia', 'seo-para-ia-geo'],
  'automatizacion-de-procesos': ['consultoria-ia-valencia', 'desarrollo-software-a-medida-valencia', 'odoo-valencia', 'email-marketing-valencia'],
  'desarrollo-software-a-medida-valencia': ['automatizacion-de-procesos', 'consultoria-ia-valencia', 'odoo-valencia', 'consultoria-transformacion-digital'],
  'consultoria-transformacion-digital': ['automatizacion-de-procesos', 'odoo-valencia', 'consultoria-ia-valencia', 'consultoria-marketing-digital-valencia'],
  'odoo-valencia': ['consultoria-transformacion-digital', 'automatizacion-de-procesos', 'tienda-online-valencia'],
  'diseno-web-valencia': ['tienda-online-valencia', 'branding-valencia', 'seo-tecnico', 'seo-valencia'],
  'tienda-online-valencia': ['diseno-web-valencia', 'odoo-valencia', 'google-ads-valencia', 'email-marketing-valencia'],
  'consultoria-marketing-digital-valencia': ['consultoria-transformacion-digital', 'seo-valencia', 'google-ads-valencia', 'branding-valencia'],
  'redes-sociales-valencia': ['marketing-contenidos-valencia', 'branding-valencia', 'agencia-publicidad-valencia', 'seo-local-valencia'],
  'generacion-leads-valencia': ['google-ads-valencia', 'email-marketing-valencia', 'consultoria-marketing-digital-valencia', 'seo-valencia'],
  'branding-valencia': ['diseno-web-valencia', 'redes-sociales-valencia', 'marketing-contenidos-valencia', 'consultoria-marketing-digital-valencia'],
  'marketing-contenidos-valencia': ['seo-valencia', 'seo-para-ia-geo', 'redes-sociales-valencia', 'email-marketing-valencia'],
  'email-marketing-valencia': ['generacion-leads-valencia', 'automatizacion-de-procesos', 'marketing-contenidos-valencia', 'analitica-web-valencia'],
}

// Pages that support a service: key -> { es: [path, label], en: [path, label] }. A page that exists in one language only is skipped in the other.
const guide = (key) => Object.fromEntries(Object.entries(GUIDES[key]).filter(([, g]) => g).map(([lang, g]) => [lang, [g.path, g.title]]))
const PAGES = {
  seoLocal: guide('seo-local'), gbp: guide('google-business-profile'), cwv: guide('core-web-vitals'), ga4: guide('ga4'),
  certificate: guide('certificado-digital'), direct: guide('marca-blanca'), nomad: guide('digital-nomad'),
  gtm: { es: ['/guias/analitica-web/google-tag-manager/', 'Google Tag Manager: qué es y cómo configurarlo'], en: ['/en/guides/web-analytics/google-tag-manager/', 'Google Tag Manager: what it is and how to set it up'] },
  ads: { es: ['/guias/publicidad/google-ads/', 'Google Ads para negocios de Valencia'], en: ['/en/guides/advertising/google-ads/', 'Google Ads for businesses in Valencia'] },
  grants: { es: ['/ecosistema/ayudas-subvenciones/', 'Ayudas para digitalizar tu pyme'], en: ['/en/ecosystem/grants/', 'Grants to digitalise your SME'] },
  startups: { es: ['/ecosistema/startups-valencia/', 'Ecosistema de startups de Valencia'], en: ['/en/ecosystem/startups-valencia/', 'Startup ecosystem in Valencia'] },
}
const SUPPORT = {
  'seo-valencia': ['seoLocal', 'gbp'], 'seo-tecnico': ['cwv', 'ga4'], 'seo-para-ia-geo': ['seoLocal', 'cwv'], 'seo-internacional': ['nomad', 'ga4'],
  'seo-local-valencia': ['gbp', 'seoLocal'], 'google-ads-valencia': ['ads', 'ga4'], 'agencia-publicidad-valencia': ['ads', 'gtm'],
  'analitica-web-valencia': ['gtm', 'ga4'], 'consultoria-ia-valencia': ['grants'], 'automatizacion-de-procesos': ['certificate', 'grants'],
  'desarrollo-software-a-medida-valencia': ['startups', 'grants'], 'consultoria-transformacion-digital': ['grants', 'certificate'],
  'odoo-valencia': ['grants', 'certificate'], 'diseno-web-valencia': ['cwv', 'direct'], 'tienda-online-valencia': ['cwv', 'ga4'],
  'consultoria-marketing-digital-valencia': ['direct', 'ga4'], 'redes-sociales-valencia': ['gbp'], 'generacion-leads-valencia': ['ads', 'ga4'],
  'branding-valencia': ['gbp', 'startups'], 'marketing-contenidos-valencia': ['seoLocal'], 'email-marketing-valencia': ['ga4', 'gtm'],
}
export const supportPages = (esSlug, lang) => (SUPPORT[esSlug] || []).map((k) => PAGES[k][lang]).filter(Boolean)

export const relatedServices = (esSlug, lang) =>
  RELATED[esSlug].map((r) => (lang === 'en' ? SERVICES_EN.find((s) => s.es === r) : bySlug(r)))
