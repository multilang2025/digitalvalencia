// Services by type, same three groups as the footer. Keyed by the Spanish slug; the order here is the order on the page.
export const SERVICE_GROUPS = [
  {
    key: 'seo',
    title: { es: 'Visibilidad en buscadores e IA', en: 'Search and AI visibility' },
    slugs: ['seo-valencia', 'seo-local-valencia', 'seo-tecnico', 'seo-para-ia-geo', 'seo-internacional'],
  },
  {
    key: 'marketing',
    title: { es: 'Marketing y web', en: 'Marketing and web' },
    slugs: [
      'consultoria-marketing-digital-valencia', 'google-ads-valencia', 'agencia-publicidad-valencia', 'analitica-web-valencia',
      'diseno-web-valencia', 'tienda-online-valencia', 'generacion-leads-valencia', 'redes-sociales-valencia',
      'marketing-contenidos-valencia', 'email-marketing-valencia', 'branding-valencia',
    ],
  },
  {
    key: 'transformacion',
    title: { es: 'Transformación digital', en: 'Digital transformation' },
    slugs: [
      'consultoria-transformacion-digital', 'consultoria-ia-valencia', 'automatizacion-de-procesos',
      'desarrollo-software-a-medida-valencia', 'odoo-valencia',
    ],
  },
]

// Services of one language by type. Stops the build when a service has no type or a type would show one card on its own.
export function groupServices(services, lang) {
  const bySlug = new Map(services.map((s) => [s.es || s.slug, s]))
  const groups = SERVICE_GROUPS.map((g) => ({
    key: g.key,
    title: g.title[lang],
    services: g.slugs.map((slug) => bySlug.get(slug)).filter(Boolean),
  }))
  const placed = new Set(SERVICE_GROUPS.flatMap((g) => g.slugs))
  for (const slug of bySlug.keys()) if (!placed.has(slug)) throw new Error(`Add ${slug} to a type in app/data/service-groups.js`)
  for (const g of groups) if (g.services.length === 1) throw new Error(`Type "${g.key}" (${lang}) has a single card: merge it with another type`)
  return groups
}
