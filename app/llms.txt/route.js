// /llms.txt (llmstxt.org format): a plain-text map of the site for AI assistants.
// Built from the same data files as the pages and the sitemap, so a new page or price appears here by itself.
import { SITEMAP_CATEGORIES } from '../data/sitemap-pages'
import { SERVICES } from '../data/services'
import { SERVICES_EN } from '../data/services-en'
import { DEFINITIONS } from '../data/service-facts'
import { GUIDES } from '../data/guides'
import { ABOUT } from '../data/about'
import { SEO_FROM, eur, eurEn } from '../data/pricing'
import { OWNER } from '../data/legal'

export const dynamic = 'force-static'

const SITE = 'https://digitalvalencia.com'

// path -> one-line description: the service definition, or the page's own meta description.
const DESC = Object.fromEntries([
  ...SERVICES.map((s) => [`/servicios/${s.slug}/`, DEFINITIONS[s.slug][0]]),
  ...SERVICES_EN.map((s) => [`/en/services/${s.slug}/`, DEFINITIONS[s.es][1]]),
  ...[...Object.values(GUIDES), ABOUT].flatMap((g) => [g.es, g.en]).filter((g) => g?.path).map((g) => [g.path, g.description]),
])

// The last category is the legal one: llms.txt calls "Optional" what an assistant can skip.
const LEGAL = SITEMAP_CATEGORIES.at(-1)

function list(pages, lang) {
  return pages.map((p) => p[lang]).filter(Boolean)
    .map(([path, label]) => `- [${label}](${SITE}${path})${DESC[path] ? `: ${DESC[path]}` : ''}`)
}

function sections(lang, heading) {
  return SITEMAP_CATEGORIES.filter((c) => c !== LEGAL)
    .flatMap((c) => [`## ${heading(c.title[lang])}`, '', ...list(c.pages, lang), ''])
}

export function GET() {
  const text = [
    '# Digital Valencia',
    '',
    `> Agencia SEO y de marketing digital en Valencia (España) para pymes: SEO local, técnico, internacional y para IA (GEO), Google Ads, analítica web, diseño web y automatización. SEO desde ${eur(SEO_FROM[0])} al mes, con auditoría gratuita de 20 minutos, plan por escrito y sin permanencia.`,
    '',
    'Datos clave:',
    '',
    `- Precios de SEO: desde ${SEO_FROM.map(eur).join(', ')} al mes (sin IVA), según el alcance. Desarrollo a medida: automatización desde 1.500 €, aplicación web desde 4.000 € y plataforma multilingüe desde 9.000 € (sin IVA). Las páginas web y tiendas online se presupuestan por escrito.`,
    '- Condiciones: trabajo mes a mes, sin permanencia; cualquiera de las dos partes puede terminar avisando con tiempo.',
    '- Dirección de los proyectos: Mike Bastin (https://mikebastin.com/), con más de 20 años en búsqueda.',
    '- Idiomas de trabajo: español, inglés, francés y neerlandés.',
    `- Empresa: ${OWNER.tradeName} es un nombre comercial de ${OWNER.name}, ${OWNER.address}.`,
    `- Contacto: ${OWNER.email}, teléfono ${OWNER.phone}, WhatsApp ${OWNER.whatsapp}, o ${SITE}/presupuesto/`,
    '',
    `In English: Digital Valencia is an SEO and digital marketing agency in Valencia, Spain. SEO from ${eurEn(SEO_FROM[0])} a month, with a free 20-minute audit, a written plan and no lock-in. English pages are listed below under "English".`,
    '',
    ...sections('es', (t) => t),
    ...sections('en', (t) => `English: ${t}`),
    '## Optional',
    '',
    ...list(LEGAL.pages, 'es'),
    ...list(LEGAL.pages, 'en'),
    '',
  ].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
