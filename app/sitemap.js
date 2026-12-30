// /sitemap.xml: built from app/data/sitemap-pages.js (one registry shared with the HTML sitemap).
// Each URL carries its hreflang alternates when the page exists in both languages (app/data/i18n.js).
import { xmlEntries } from './data/sitemap-pages'
import { PAIRS } from './data/i18n'
import { MODIFIED } from './data/seo'

const SITE = 'https://digitalvalencia.com'

export default function sitemap() {
  const lastModified = new Date(MODIFIED)
  return xmlEntries().map(({ path, priority, freq, modified }) => {
    const pair = PAIRS.find((p) => p.includes(path))
    return {
      url: SITE + path,
      lastModified: modified ? new Date(modified) : lastModified,
      changeFrequency: freq,
      priority,
      ...(pair ? { alternates: { languages: { 'es-ES': SITE + pair[0], en: SITE + pair[1] } } } : {}),
    }
  })
}
