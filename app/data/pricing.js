// Real pricing data for digitalvalencia.com.
// SEO monthly "desde" tariffs: given by Mike Bastin on 2026-12-20 (300, 600 and 1,200 EUR per month). Change them here only.
export const SEO_FROM = [300, 600, 1200]

// Development "desde" tariffs, the ones published on globaprom.com (Mike's own site), VAT not included. Checked 2026-12-22.
// No in-house website or online shop tariff exists yet: those are quoted in writing. Never publish third-party market prices (CLAUDE.md).
export const DEV_FROM = [
  { from: 1500, es: ['Automatización de procesos', 'Un proceso manual automatizado de principio a fin, con gestión de errores.', '/servicios/automatizacion-de-procesos/'], en: ['Process automation', 'One manual process automated end to end, with error handling.', '/en/services/process-automation/'] },
  { from: 4000, es: ['Aplicación web a medida', 'Portal de cliente o herramienta interna, con usuarios, permisos y área de administración.', '/servicios/desarrollo-software-a-medida-valencia/'], en: ['Custom web app', 'Customer portal or internal tool, with users, permissions and an admin area.', '/en/services/custom-software-valencia/'] },
  { from: 9000, es: ['Plataforma multilingüe', 'Una aplicación web pensada desde el origen para varios idiomas y divisas.', '/servicios/desarrollo-software-a-medida-valencia/'], en: ['Multilingual platform', 'A web app designed from the start for several languages and currencies.', '/en/services/custom-software-valencia/'] },
]

// es-ES style: 1.200 €
export const eur = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'
// en style: €1,200
export const eurEn = (n) => '€' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
