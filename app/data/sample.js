// SAMPLE DATA for the design prototype. Nothing here is verified.
// Replace with real data (docs/08-sources-of-truth.md) before launch.
// Rules: no real agencies ranked, no invented authors, ratings or reviews.

export const SERVICES = [
  { slug: 'seo-valencia', name: 'SEO', desc: 'Posicionamiento orgánico y SEO local para negocios de Valencia.', from: 300, to: 1500, unit: '€/mes' },
  { slug: 'diseno-web-valencia', name: 'Diseño web', desc: 'Webs corporativas, landings y tiendas online.', from: 800, to: 6000, unit: '€' },
  { slug: 'google-ads-valencia', name: 'Google Ads', desc: 'Gestión de campañas de búsqueda, display y Performance Max.', from: 250, to: 1200, unit: '€/mes + inversión' },
]

export const WEB_PRICES = [
  { type: 'Landing page', from: 400, typical: 900, to: 1800, note: '1 página, plantilla adaptada, formulario' },
  { type: 'Web corporativa', from: 1200, typical: 2500, to: 5000, note: '5–15 páginas, diseño a medida, CMS' },
  { type: 'Tienda online', from: 2500, typical: 5000, to: 12000, note: 'Catálogo, pagos, envíos, integraciones' },
  { type: 'Web a medida', from: 6000, typical: 12000, to: 30000, note: 'Funcionalidades propias, áreas privadas, API' },
]

export const SEO_PRICES = [
  { label: 'Precio mensual mínimo', value: '300 €' },
  { label: 'Precio mensual típico', value: '600 € – 900 €' },
  { label: 'Precio mensual máximo', value: '1.500 €+' },
  { label: 'Auditoría SEO puntual', value: '400 € – 1.200 €' },
  { label: 'Permanencia habitual', value: '3–6 meses' },
]

export const EVENTS = [
  { day: 14, month: 'enero', monthKey: '2027-01', title: 'Encuentro de ejemplo: SEO local para comercios', venue: 'Espacio de ejemplo, Ruzafa', topic: 'SEO', free: true },
  { day: 22, month: 'enero', monthKey: '2027-01', title: 'Taller de ejemplo: GA4 y Consent Mode v2', venue: 'Coworking de ejemplo, Ciutat Vella', topic: 'Analítica', free: false },
  { day: 5, month: 'febrero', monthKey: '2027-02', title: 'Meetup de ejemplo: IA para pymes', venue: 'Auditorio de ejemplo, Campus', topic: 'IA', free: true },
  { day: 19, month: 'febrero', monthKey: '2027-02', title: 'Jornada de ejemplo: ecommerce en Valencia', venue: 'Centro de ejemplo, Marítim', topic: 'Ecommerce', free: false },
  { day: 11, month: 'marzo', monthKey: '2027-03', title: 'Afterwork de ejemplo: startups y marketing', venue: 'Local de ejemplo, Benimaclet', topic: 'Startups', free: true },
]

// es-ES Intl skips the separator on 4-digit numbers; DESIGN.md wants 1.200 €
export const eur = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'
