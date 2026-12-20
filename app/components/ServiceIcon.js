import { Search, Wrench, Sparkles, Globe, MousePointerClick, BarChart3 } from 'lucide-react'

const MAP = {
  'seo-valencia': Search,
  'seo-tecnico': Wrench,
  'seo-para-ia-geo': Sparkles,
  'seo-internacional': Globe,
  'google-ads-valencia': MousePointerClick,
  'analitica-web-valencia': BarChart3,
}

export default function ServiceIcon({ slug, size = 24 }) {
  const Glyph = MAP[slug] || Search
  return (
    <span className="icon-tile" aria-hidden="true">
      <Glyph size={size} strokeWidth={1.75} />
    </span>
  )
}
