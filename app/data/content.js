// Spanish content moved from mikebastin.com/es/ (owner, 2026-12-30). One JSON file per page in content/es/, read at build time only.
// content-index.json is the light list (titles, dates, topics) used by the hubs, the sitemap, the social cards and the article dates.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import INDEX from './content-index.json'
import MERGED from '../../content/merged.json'

export const contentEntries = (type) => Object.entries(INDEX).filter(([, e]) => e.type === type).map(([path, e]) => ({ path, ...e }))
export const posts = () => contentEntries('post').sort((a, b) => b.modified.localeCompare(a.modified))
export const isTopic = (path) => path.startsWith('/blog/temas/')

export function content(path) {
  const entry = INDEX[path]
  if (!entry) return null
  return { ...entry, ...JSON.parse(readFileSync(join(process.cwd(), 'content/es', entry.file), 'utf8')) }
}

// Last path segment of every page of a section, for generateStaticParams.
export const slugsUnder = (base) => Object.keys(INDEX).filter((p) => p.startsWith(base) && p !== base && !p.slice(base.length, -1).includes('/')).map((p) => ({ slug: p.slice(base.length, -1) }))

// Useful text of the mikebastin.com/es/ pages that were merged into an existing page of this site.
export const mergedInto = (path) => MERGED[path] || []

export const TOPICS = {
  'seo-multilingue': 'SEO multilingüe',
  'ia-y-geo': 'IA y GEO',
  'ia-y-traduccion': 'IA y traducción',
  'analisis-de-la-competencia': 'Análisis de la competencia',
  'seo-local': 'SEO local',
  'contenido-y-marketing': 'Contenido y marketing',
}

// Translations of these pages live on mikebastin.com, so the hreflang set spans both domains and must match the one printed there.
export function crossLanguages(path, { en, fr } = {}) {
  if (!en && !fr) return undefined
  return { es: path, ...(en && { en }), ...(fr && { fr }), 'x-default': en || fr || path }
}
