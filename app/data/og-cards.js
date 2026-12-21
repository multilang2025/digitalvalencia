// Social cards (1200x630 JPEG), one per page: path -> [title, kicker]. Drawn by app/og/[...path]/route.js at build time.
// A page missing here still gets its own card: services use h1 + short name, other pages use their label in sitemap-pages.js.
import { SERVICES } from './services'
import { SERVICES_EN } from './services-en'
import { SITEMAP_CATEGORIES } from './sitemap-pages'

const CARDS = {
  '/': ['Agencia SEO en Valencia', 'Auditoría gratuita · SEO desde 300 € al mes'],
  '/ecosistema/aceleradoras/': ['Aceleradoras de startups en Valencia', 'Ecosistema'],
  '/ecosistema/ayudas-subvenciones/': ['Ayudas para digitalizar tu pyme', 'Guía de ayudas'],
  '/ecosistema/ayudas-subvenciones/kit-digital/': ['Kit Digital: importes y estado actual', 'Guía de ayudas'],
  '/ecosistema/startups-valencia/': ['Startups en Valencia: aceleradoras, espacios y eventos', 'Ecosistema'],
  '/en/': ['SEO agency in Valencia', 'Free audit · SEO from €300 a month'],
  '/en/about/': ['Who is behind Digital Valencia', 'About'],
  '/en/ecosystem/accelerators/': ['Startup accelerators in Valencia', 'Ecosystem'],
  '/en/ecosystem/grants/': ['Digitalisation grants for Valencia SMEs', 'Grants guide'],
  '/en/ecosystem/grants/kit-digital/': ['Kit Digital: grant amounts and status', 'Grants guide'],
  '/en/ecosystem/startups-valencia/': ['Startups in Valencia: accelerators, spaces and events', 'Ecosystem'],
  '/en/events/': ['Digital events in Valencia: upcoming dates', 'Events'],
  '/en/events/valencia-digital-summit/': ['Valencia Digital Summit 2027', '20 and 21 October 2027'],
  '/en/guides/': ['Digital marketing guides', 'Guides for companies in Valencia'],
  '/en/guides/admin/digital-certificate-valencia/': ['Digital certificate in Valencia', 'How to get it, step by step'],
  '/en/guides/advertising/google-ads/': ['Google Ads for your business', 'Guide · Advertising'],
  '/en/guides/remote-work/digital-nomad-valencia/': ['Digital nomad in Valencia', 'What daily work life is like'],
  '/en/guides/seo/google-business-profile/': ['Google Business Profile: how to optimise your listing', 'Guide · Local SEO'],
  '/en/guides/seo/local-seo/': ['Local SEO: how to show up when customers search nearby', 'Guide · Local SEO'],
  '/en/guides/web-analytics/ga4/': ['Set up Google Analytics 4: steps for your website', 'Guide · Web analytics'],
  '/en/guides/web-analytics/google-tag-manager/': ['Google Tag Manager: what it is and how to set it up', 'Guide · Web analytics'],
  '/en/guides/web/core-web-vitals/': ['Core Web Vitals: what they are and what values to aim for', 'Guide · Web performance'],
  '/en/pricing/website-cost-valencia/': ['SEO and website prices in Valencia', 'SEO from €300 a month'],
  '/en/quote/': ['Request a quote or a free audit', 'Free 20-minute audit'],
  '/en/services/': ['Digital marketing in Valencia: SEO, Google Ads and analytics', 'Services · Free audit'],
  '/en/services/ai-consulting-valencia/': ['AI consulting in Valencia', 'AI consulting · Service'],
  '/en/services/ai-seo-geo/': ['SEO for AI: get named by ChatGPT', 'SEO for AI (GEO) · Service'],
  '/en/services/custom-software-valencia/': ['Custom software in Valencia', 'Custom software · Service'],
  '/en/services/digital-transformation-valencia/': ['Digital transformation consulting in Valencia', 'Digital transformation · Service'],
  '/en/services/google-ads-valencia/': ['Google Ads in Valencia', 'Advertising · Service'],
  '/en/services/international-seo/': ['International and multilingual SEO', 'International SEO · Service'],
  '/en/services/local-seo-valencia/': ['Local SEO in Valencia', 'Local SEO · Service'],
  '/en/services/odoo-valencia/': ['Odoo setup and maintenance in Valencia', 'Odoo · Service'],
  '/en/services/process-automation/': ['Process automation with AI', 'Automation · Service'],
  '/en/services/seo-valencia/': ['SEO service in Valencia', 'SEO · Service'],
  '/en/services/technical-seo/': ['Technical SEO for your website', 'Technical SEO · Service'],
  '/en/services/web-analytics-valencia/': ['Web analytics: GA4 and Tag Manager', 'Analytics · Service'],
  '/en/services/web-design-valencia/': ['Web design in Valencia', 'Web design · Service'],
  '/eventos/': ['Eventos digitales en Valencia: próximas citas', 'Eventos'],
  '/eventos/valencia-digital-summit/': ['Valencia Digital Summit 2027', '20 y 21 de octubre de 2027'],
  '/guias/': ['Guías de marketing digital', 'Guías para empresas de Valencia'],
  '/guias/analitica-web/ga4/': ['Configurar Google Analytics 4: pasos para tu web', 'Guía · Analítica web'],
  '/guias/analitica-web/google-tag-manager/': ['Google Tag Manager: qué es y cómo configurarlo', 'Guía · Analítica web'],
  '/guias/marketing/marca-blanca/': ['Marca blanca o trato directo', 'Quién hace tu marketing'],
  '/guias/publicidad/google-ads/': ['Google Ads para tu negocio', 'Guía · Publicidad'],
  '/guias/seo/google-business-profile/': ['Google Business Profile: cómo optimizar tu ficha', 'Guía · SEO local'],
  '/guias/seo/seo-local/': ['SEO local: cómo aparecer cuando te buscan cerca', 'Guía · SEO local'],
  '/guias/tramites/certificado-digital-valencia/': ['Certificado digital en Valencia', 'Cómo sacarlo paso a paso'],
  '/guias/web/core-web-vitals/': ['Core Web Vitals: qué son y qué valores debe tener tu web', 'Guía · Rendimiento web'],
  '/precios/precio-pagina-web-valencia/': ['Precios de SEO y de páginas web en Valencia', 'SEO desde 300 € al mes'],
  '/presupuesto/': ['Pide presupuesto o una auditoría gratuita', 'Auditoría gratuita de 20 minutos'],
  '/servicios/': ['Marketing digital en Valencia: SEO, Google Ads y analítica', 'Servicios · Auditoría gratuita'],
  '/servicios/agencia-publicidad-valencia/': ['Agencia de publicidad online en Valencia', 'Publicidad online · Servicio'],
  '/servicios/analitica-web-valencia/': ['Analítica web: GA4 y Tag Manager', 'Analítica · Servicio'],
  '/servicios/automatizacion-de-procesos/': ['Automatización de procesos con IA', 'Automatización · Servicio'],
  '/servicios/consultoria-ia-valencia/': ['Consultoría de IA en Valencia', 'Consultoría de IA · Servicio'],
  '/servicios/consultoria-marketing-digital-valencia/': ['Consultoría de marketing digital en Valencia', 'Consultoría de marketing · Servicio'],
  '/servicios/consultoria-transformacion-digital/': ['Asesoría en transformación digital en Valencia', 'Transformación digital · Servicio'],
  '/servicios/desarrollo-software-a-medida-valencia/': ['Software a medida en Valencia', 'Software a medida · Servicio'],
  '/servicios/diseno-web-valencia/': ['Diseño web en Valencia', 'Diseño web · Servicio'],
  '/servicios/google-ads-valencia/': ['Google Ads en Valencia', 'Publicidad · Servicio'],
  '/servicios/odoo-valencia/': ['Odoo en Valencia: implantación y mantenimiento', 'Odoo · Servicio'],
  '/servicios/seo-internacional/': ['SEO internacional y multilingüe', 'SEO internacional · Servicio'],
  '/servicios/seo-local-valencia/': ['SEO local en Valencia', 'SEO local · Servicio'],
  '/servicios/seo-para-ia-geo/': ['SEO para IA: que ChatGPT te nombre', 'SEO para IA (GEO) · Servicio'],
  '/servicios/seo-tecnico/': ['SEO técnico para tu web', 'SEO técnico · Servicio'],
  '/servicios/seo-valencia/': ['Servicio de SEO en Valencia', 'SEO · Servicio'],
  '/sobre-nosotros/': ['Quién está detrás de Digital Valencia', 'Sobre nosotros'],
}

const isEn = (path) => path.startsWith('/en/')

const AUTO = Object.fromEntries([
  ...SITEMAP_CATEGORIES.flatMap((c) => c.pages.flatMap((p) => ['es', 'en'].filter((l) => p[l]).map((l) => [p[l][0], [p[l][1], c.title[l]]]))),
  ...SERVICES.map((s) => [`/servicios/${s.slug}/`, [s.h1, `${s.short} · Servicio`]]),
  ...SERVICES_EN.map((s) => [`/en/services/${s.slug}/`, [s.h1, `${s.short} · Service`]]),
])

export const CARD_PATHS = [...new Set([...Object.keys(AUTO), ...Object.keys(CARDS)])]

// Card of a page. A path outside the registry falls back to the home card of its language.
export function cardFor(path) {
  const own = CARDS[path] || AUTO[path]
  const from = own ? path : isEn(path) ? '/en/' : '/'
  const [title, kicker] = own || CARDS[from]
  return { title, kicker, lang: isEn(from) ? 'en' : 'es', url: from === '/' ? '/og/home.jpg' : `/og${from.slice(0, -1)}.jpg` }
}
