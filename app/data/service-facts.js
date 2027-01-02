// "Key facts" box of every service page: a one-sentence definition that makes sense out of context (AI assistants quote it as is),
// plus price, area, languages and conditions. Prices come only from pricing.js; a service without its own tariff is quoted in writing.
// Keyed by the Spanish slug; `def` never repeats another page's head term (docs/12-editorial-style.md).
import { SEO_FROM, DEV_FROM, eur, eurEn } from './pricing'

export const DEFINITIONS = {
  'seo-valencia': [
    'El servicio de SEO de Digital Valencia es un trabajo mensual que mejora la visibilidad de una empresa en Google y en las respuestas de IA: SEO local, SEO técnico y contenidos.',
    'The Digital Valencia SEO service is monthly work that improves a company’s visibility on Google and in AI answers: local SEO, technical SEO and content.',
  ],
  'seo-tecnico': [
    'El SEO técnico es el trabajo sobre rastreo, indexación, velocidad, redirecciones y datos estructurados que permite a los buscadores leer bien una web.',
    'Technical SEO is the work on crawling, indexing, speed, redirects and structured data that lets search engines read a website properly.',
  ],
  'seo-para-ia-geo': [
    'El SEO para IA, o GEO (optimización para motores generativos), prepara las páginas de una empresa para que ChatGPT, Perplexity y los AI Overviews de Google puedan usarlas y citarlas.',
    'SEO for AI, or GEO (generative engine optimisation), prepares a company’s pages so that ChatGPT, Perplexity and Google AI Overviews can use and cite them.',
  ],
  'seo-internacional': [
    'El SEO internacional adapta una web a varios países e idiomas, con palabras clave propias, redacción nativa y etiquetas hreflang para cada mercado.',
    'International SEO adapts a website to several countries and languages, with its own keywords, native copy and hreflang tags for each market.',
  ],
  'google-ads-valencia': [
    'La gestión de Google Ads consiste en crear, medir y optimizar cada mes campañas de anuncios, con seguimiento del coste de cada consulta cualificada.',
    'Google Ads management means creating, measuring and optimising ad campaigns every month, with tracking of what each qualified enquiry costs.',
  ],
  'analitica-web-valencia': [
    'La analítica web mide de dónde llegan las visitas, las consultas y las ventas de una web, con Google Analytics 4, Google Tag Manager y datos del CRM.',
    'Web analytics measures where a website’s visits, enquiries and sales come from, using Google Analytics 4, Google Tag Manager and CRM data.',
  ],
  'consultoria-ia-valencia': [
    'La consultoría de IA identifica qué tareas de una empresa conviene automatizar con inteligencia artificial, con qué herramientas y dónde hace falta revisión humana.',
    'AI consulting identifies which tasks in a company are worth automating with artificial intelligence, with which tools, and where human review is needed.',
  ],
  'automatizacion-de-procesos': [
    'La automatización de procesos con IA convierte tareas manuales, como copiar datos, montar documentos o pedir aprobaciones, en flujos que se ejecutan solos y avisan si algo falla.',
    'Process automation with AI turns manual tasks, such as copying data, assembling documents or requesting approvals, into flows that run on their own and send an alert if something fails.',
  ],
  'desarrollo-software-a-medida-valencia': [
    'El software a medida es una aplicación web o una herramienta interna construida para un proceso concreto de una empresa, que recibe el código fuente completo.',
    'Custom software is a web app or internal tool built for one company’s specific process, and the company receives the full source code.',
  ],
  'seo-local-valencia': [
    'El SEO local hace que un negocio aparezca en Google y en Google Maps cuando alguien busca cerca, gracias a su ficha de Google Business Profile, sus reseñas y sus páginas por zona.',
    'Local SEO makes a business show up on Google and Google Maps when someone searches nearby, through its Google Business Profile, its reviews and its area pages.',
  ],
  'diseno-web-valencia': [
    'El servicio de diseño web de Digital Valencia crea o renueva webs de autónomos y pymes, pensadas para el móvil y con la base de SEO incluida.',
    'The Digital Valencia web design service creates or redesigns websites for freelancers and small businesses, built for mobile and with the SEO basics included.',
  ],
  'odoo-valencia': [
    'Odoo es un programa de gestión modular que reúne ventas, CRM, facturación e inventario; el servicio cubre su configuración, la migración de datos, la formación y el mantenimiento.',
    'Odoo is modular management software that brings together sales, CRM, invoicing and inventory; the service covers its setup, data migration, training and maintenance.',
  ],
  'consultoria-marketing-digital-valencia': [
    'La consultoría de marketing digital analiza los canales de una empresa y entrega un plan por escrito con prioridades, presupuesto e indicadores.',
    'Digital marketing consulting analyses a company’s channels and delivers a written plan with priorities, budget and indicators.',
  ],
  'consultoria-transformacion-digital': [
    'La asesoría en transformación digital revisa los procesos y las herramientas de una empresa y los ordena en un plan de digitalización por fases.',
    'Digital transformation consulting reviews a company’s processes and tools and organises them into a digitalisation roadmap in phases.',
  ],
  'agencia-publicidad-valencia': [
    'El servicio de publicidad online prepara campañas en Google (búsqueda, display y YouTube), sus anuncios y sus páginas de destino, y mide cada consulta.',
    'The online advertising service prepares Google campaigns (search, display and YouTube), their ads and landing pages, and measures every enquiry.',
  ],
  'tienda-online-valencia': [
    'El servicio de tienda online crea un ecommerce con catálogo, pagos, envíos, textos legales y medición de ventas, que la propia empresa puede gestionar.',
    'The online shop service creates an e-commerce site with catalogue, payments, shipping, legal texts and sales tracking that the company can run itself.',
  ],
  'redes-sociales-valencia': [
    'La gestión de redes sociales cubre el plan de contenidos, las publicaciones, la respuesta a mensajes y un informe mensual.',
    'Social media management covers the content plan, the posts, replies to messages and a monthly report.',
  ],
  'generacion-leads-valencia': [
    'La generación de leads atrae contactos interesados en comprar mediante una oferta clara, páginas de captación, formularios y seguimiento hasta la venta.',
    'Lead generation attracts contacts interested in buying through a clear offer, landing pages, forms and follow-up through to the sale.',
  ],
  'branding-valencia': [
    'El branding define el posicionamiento, el mensaje y la identidad visual de una empresa para que su marca se reconozca igual en todos los canales.',
    'Branding defines a company’s positioning, message and visual identity so that its brand is recognised the same way on every channel.',
  ],
  'marketing-contenidos-valencia': [
    'El marketing de contenidos crea artículos y páginas a partir de lo que buscan los clientes de una empresa, y mide las visitas y las consultas que generan.',
    'Content marketing creates articles and pages based on what a company’s customers search for, and measures the visits and enquiries they generate.',
  ],
  'email-marketing-valencia': [
    'El email marketing envía campañas y correos automáticos a una lista de contactos que ha dado su consentimiento, segmentada y con resultados medidos.',
    'Email marketing sends campaigns and automated emails to a segmented contact list that has given its consent, with measured results.',
  ],
}

// Service (Spanish slug) -> [from, 'month' for a monthly tariff]. Only tariffs published on the pricing page.
const TARIFF = {
  'seo-valencia': [SEO_FROM[0], 'month'],
  'automatizacion-de-procesos': [DEV_FROM[0].from],
  'desarrollo-software-a-medida-valencia': [DEV_FROM[1].from],
}
export const tariffOf = (esSlug) => TARIFF[esSlug] || null

const UI = {
  es: {
    title: 'precio, zona y condiciones', what: 'Qué es', price: 'Precio', area: 'Zona', languages: 'Idiomas', lead: 'Dirección', terms: 'Condiciones',
    month: (n) => `Desde ${eur(n)} al mes (sin IVA), según el alcance`, once: (n) => `Desde ${eur(n)} (sin IVA), según el alcance`,
    quote: 'Presupuesto por escrito después de una auditoría gratuita de 20 minutos',
    areaText: 'Valencia y su área metropolitana; a distancia, el resto de España y Europa', languagesText: 'Español, inglés, francés y neerlandés',
    termsText: 'Alcance por escrito y sin permanencia', updated: 'Actualizado: enero de 2027',
  },
  en: {
    title: 'price, area and terms', what: 'What it is', price: 'Price', area: 'Area', languages: 'Languages', lead: 'Led by', terms: 'Terms',
    month: (n) => `From ${eurEn(n)} a month (excluding VAT), depending on scope`, once: (n) => `From ${eurEn(n)} (excluding VAT), depending on scope`,
    quote: 'Written quote after a free 20-minute audit',
    areaText: 'Valencia and its metropolitan area; remotely, the rest of Spain and Europe', languagesText: 'Spanish, English, French and Dutch',
    termsText: 'Scope in writing and no lock-in', updated: 'Updated: January 2027',
  },
}

export function serviceFacts(esSlug, lang) {
  const t = UI[lang]
  const tariff = tariffOf(esSlug)
  const definition = DEFINITIONS[esSlug]?.[lang === 'en' ? 1 : 0]
  if (!definition) throw new Error(`Add ${esSlug} to DEFINITIONS in app/data/service-facts.js`)
  return {
    title: t.title,
    updated: t.updated,
    definition,
    rows: [
      [t.what, definition],
      [t.price, tariff ? (tariff[1] ? t.month : t.once)(tariff[0]) : t.quote],
      [t.area, t.areaText],
      [t.languages, t.languagesText],
      [t.lead, 'Mike Bastin'],
      [t.terms, t.termsText],
    ],
  }
}
