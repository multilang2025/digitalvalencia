// SINGLE SOURCE OF TRUTH for the pages listed for search engines (/sitemap.xml) and for people (HTML sitemap).
// A new page is added here and nowhere else. Same rule as ValenciaMove (its rule 35): XML and HTML sitemaps
// are built from one registry, in every language the page ships.
// `es` / `en` are [path, label]; a page that exists in one language only leaves the other out.
// Language pairs for hreflang come from app/data/i18n.js (PAIRS), not from here.
import { SERVICES } from './services'
import { SERVICES_EN } from './services-en'
import { PAIRS } from './i18n'
import CONTENT from './content-index.json'

// Pages moved from mikebastin.com/es/ (content/es/): they list themselves, Spanish only here.
const moved = (test, priority) => Object.entries(CONTENT).filter(([path, e]) => test(path, e)).map(([path, e]) => ({ es: [path, e.h1], priority, freq: 'monthly', modified: e.modified }))

const serviceEn = (esSlug) => SERVICES_EN.find((s) => s.es === esSlug)

// hreflang pairs come from nav-services.js: stop the build when an English service was not added there.
for (const s of SERVICES_EN) {
  const pair = PAIRS.find(([es]) => es === `/servicios/${s.es}/`)
  if (pair?.[1] !== `/en/services/${s.slug}/`) throw new Error(`Add ${s.slug} to NAV_SERVICES.en in app/data/nav-services.js`)
}

export const SITEMAP_CATEGORIES = [
  {
    title: { es: 'Digital Valencia', en: 'Digital Valencia' },
    pages: [
      { es: ['/', 'Inicio'], en: ['/en/', 'Home'], priority: 1.0, freq: 'weekly' },
      { es: ['/sobre-nosotros/', 'Sobre nosotros'], en: ['/en/about/', 'About'], priority: 0.6, freq: 'yearly' },
      { es: ['/presupuesto/', 'Pide presupuesto o auditoría gratuita'], en: ['/en/quote/', 'Get a quote or a free audit'], priority: 0.5, freq: 'yearly' },
    ],
  },
  {
    title: { es: 'Servicios', en: 'Services' },
    pages: [
      { es: ['/servicios/', 'Todos los servicios'], en: ['/en/services/', 'All services'], priority: 0.9, freq: 'monthly' },
      ...SERVICES.map((s) => ({
        es: [`/servicios/${s.slug}/`, s.h1],
        en: serviceEn(s.slug) ? [`/en/services/${serviceEn(s.slug).slug}/`, serviceEn(s.slug).h1] : undefined,
        priority: s.slug === 'seo-valencia' ? 0.9 : 0.8,
        freq: 'monthly',
      })),
      ...moved((path) => path.startsWith('/servicios/'), 0.8),
    ],
  },
  { title: { es: 'Casos de éxito' }, pages: moved((path) => path.startsWith('/casos-de-exito/'), 0.7) },
  { title: { es: 'Blog' }, pages: moved((path, e) => path.startsWith('/blog/') || e.type === 'page' && path.startsWith('/checklist'), 0.6) },
  {
    title: { es: 'Precios', en: 'Pricing' },
    pages: [
      { es: ['/precios/precio-pagina-web-valencia/', 'Precios de SEO y de páginas web en Valencia'], en: ['/en/pricing/website-cost-valencia/', 'SEO and website prices in Valencia'], priority: 0.9, freq: 'monthly' },
    ],
  },
  {
    title: { es: 'Ecosistema digital de Valencia', en: 'Valencia digital ecosystem' },
    pages: [
      { es: ['/ecosistema/ayudas-subvenciones/kit-digital/', 'Kit Digital: importes y estado actual'], en: ['/en/ecosystem/grants/kit-digital/', 'Kit Digital: amounts and current status'], priority: 0.8, freq: 'monthly' },
      { es: ['/ecosistema/startups-valencia/', 'El ecosistema de startups de Valencia'], en: ['/en/ecosystem/startups-valencia/', 'Startup ecosystem in Valencia'], priority: 0.8, freq: 'monthly' },
      { es: ['/ecosistema/aceleradoras/', 'Aceleradoras de startups en Valencia'], en: ['/en/ecosystem/accelerators/', 'Startup accelerators in Valencia'], priority: 0.8, freq: 'monthly' },
      { es: ['/ecosistema/ayudas-subvenciones/', 'Ayudas para digitalizar tu pyme'], en: ['/en/ecosystem/grants/', 'Grants to digitalise your SME'], priority: 0.8, freq: 'monthly' },
    ],
  },
  {
    title: { es: 'Guías', en: 'Guides' },
    pages: [
      { es: ['/guias/', 'Guías de marketing digital'], en: ['/en/guides/', 'Digital marketing guides'], priority: 0.7, freq: 'monthly' },
      { es: ['/guias/analitica-web/google-tag-manager/', 'Google Tag Manager: qué es y cómo configurarlo'], en: ['/en/guides/web-analytics/google-tag-manager/', 'Google Tag Manager: what it is and how to set it up'], priority: 0.7, freq: 'yearly' },
      { es: ['/guias/publicidad/google-ads/', 'Google Ads para negocios locales'], en: ['/en/guides/advertising/google-ads/', 'Google Ads for businesses in Valencia'], priority: 0.7, freq: 'yearly' },
      { es: ['/guias/seo/seo-local/', 'SEO local: cómo aparecer cuando te buscan cerca'], en: ['/en/guides/seo/local-seo/', 'Local SEO: how to show up when customers search nearby'], priority: 0.7, freq: 'yearly' },
      { es: ['/guias/seo/google-business-profile/', 'Google Business Profile: cómo optimizar tu ficha'], en: ['/en/guides/seo/google-business-profile/', 'Google Business Profile: how to optimise your listing'], priority: 0.7, freq: 'yearly' },
      { es: ['/guias/web/core-web-vitals/', 'Core Web Vitals: qué son y qué valores debe tener tu web'], en: ['/en/guides/web/core-web-vitals/', 'Core Web Vitals: what they are and what values to aim for'], priority: 0.7, freq: 'yearly' },
      { es: ['/guias/tramites/certificado-digital-valencia/', 'Certificado digital en Valencia: cómo sacarlo'], en: ['/en/guides/admin/digital-certificate-valencia/', 'Digital certificate in Valencia: how to get one'], priority: 0.7, freq: 'monthly' },
      { en: ['/en/guides/remote-work/digital-nomad-valencia/', 'What is it like to be a digital nomad in Valencia?'], priority: 0.7, freq: 'monthly' },
      { es: ['/guias/marketing/marca-blanca/', 'Marketing digital marca blanca o trato directo'], priority: 0.6, freq: 'yearly' },
      { es: ['/guias/analitica-web/ga4/', 'Configurar Google Analytics 4: pasos para tu web'], en: ['/en/guides/web-analytics/ga4/', 'Set up Google Analytics 4: steps for your website'], priority: 0.7, freq: 'yearly' },
    ],
  },
  {
    title: { es: 'Eventos', en: 'Events' },
    pages: [
      { es: ['/eventos/', 'Eventos digitales en Valencia'], en: ['/en/events/', 'Digital events in Valencia'], priority: 0.8, freq: 'weekly' },
      { es: ['/eventos/valencia-digital-summit/', 'Valencia Digital Summit'], en: ['/en/events/valencia-digital-summit/', 'Valencia Digital Summit'], priority: 0.7, freq: 'monthly' },
    ],
  },
  {
    title: { es: 'Información legal', en: 'Legal information' },
    pages: [
      { es: ['/aviso-legal/', 'Aviso legal'], en: ['/en/legal-notice/', 'Legal notice'], priority: 0.1, freq: 'yearly' },
      { es: ['/politica-de-privacidad/', 'Política de privacidad'], en: ['/en/privacy-policy/', 'Privacy policy'], priority: 0.1, freq: 'yearly' },
      { es: ['/politica-de-cookies/', 'Política de cookies'], en: ['/en/cookie-policy/', 'Cookie policy'], priority: 0.1, freq: 'yearly' },
      { es: ['/mapa-del-sitio/', 'Mapa del sitio'], en: ['/en/sitemap/', 'Sitemap'], priority: 0.1, freq: 'yearly' },
    ],
  },
]

// Pages of one language for the HTML sitemap: [{ title, links: [[href, label]] }], empty categories dropped.
export function htmlSitemap(lang) {
  return SITEMAP_CATEGORIES.map((c) => ({
    title: c.title[lang],
    links: c.pages.map((p) => p[lang]).filter(Boolean),
  })).filter((c) => c.links.length && c.title)
}

// Flat list for sitemap.xml: every page in every language it ships.
export function xmlEntries() {
  const out = []
  for (const c of SITEMAP_CATEGORIES) {
    for (const p of c.pages) {
      for (const lang of ['es', 'en']) if (p[lang]) out.push({ path: p[lang][0], priority: p.priority, freq: p.freq, modified: p.modified })
    }
  }
  return out
}
