// Pages listed for search engines. Add each new page here when it is published.
const SITE = 'https://digitalvalencia.com'
const PAGES = [
  ['/', 1.0, 'weekly'],
  ['/precios/precio-pagina-web-valencia/', 0.9, 'monthly'],
  ['/servicios/', 0.9, 'monthly'],
  ['/servicios/seo-valencia/', 0.9, 'monthly'],
  ['/servicios/seo-tecnico/', 0.8, 'monthly'],
  ['/servicios/seo-para-ia-geo/', 0.8, 'monthly'],
  ['/servicios/seo-internacional/', 0.8, 'monthly'],
  ['/servicios/google-ads-valencia/', 0.8, 'monthly'],
  ['/servicios/analitica-web-valencia/', 0.8, 'monthly'],
  ['/ecosistema/ayudas-subvenciones/kit-digital/', 0.8, 'monthly'],
  ['/ecosistema/startups-valencia/', 0.8, 'monthly'],
  ['/eventos/', 0.8, 'weekly'],
  ['/eventos/valencia-digital-summit/', 0.7, 'monthly'],
  ['/guias/', 0.7, 'monthly'],
  ['/guias/analitica-web/google-tag-manager/', 0.7, 'yearly'],
  ['/guias/publicidad/google-ads/', 0.7, 'yearly'],
  ['/presupuesto/', 0.5, 'yearly'],
  ['/aviso-legal/', 0.1, 'yearly'],
  ['/politica-de-privacidad/', 0.1, 'yearly'],
  ['/politica-de-cookies/', 0.1, 'yearly'],
]

export default function sitemap() {
  const lastModified = new Date('2026-12-20')
  return PAGES.map(([path, priority, changeFrequency]) => ({ url: SITE + path, lastModified, changeFrequency, priority }))
}
