import { MapPin, Wrench, Sparkles, Globe, Megaphone, ChartNoAxesCombined } from 'lucide-react'

const MAP = {
  'seo-valencia': MapPin,
  'seo-tecnico': Wrench,
  'seo-para-ia-geo': Sparkles,
  'seo-internacional': Globe,
  'google-ads-valencia': Megaphone,
  'analitica-web-valencia': ChartNoAxesCombined,
}

// Icon tile. Always sits on the same line as the card title (.card-head); the glyph moves on hover.
export default function ServiceIcon({ slug, size = 22 }) {
  const Glyph = MAP[slug] || MapPin
  return (
    <span className="icon-tile" aria-hidden="true">
      <Glyph size={size} strokeWidth={1.9} />
    </span>
  )
}
export { MAP as SERVICE_ICONS }
