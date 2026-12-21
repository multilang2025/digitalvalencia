import { MapPinArea, GearSix, Sparkle, GlobeHemisphereWest, Target, ChartLineUp, Brain, Lightning, CodeBlock, Storefront } from '@phosphor-icons/react/dist/ssr'

// Phosphor duotone icons: two-tone glyphs read as illustrations rather than generic line icons.
const MAP = {
  'seo-valencia': MapPinArea,
  'seo-tecnico': GearSix,
  'seo-para-ia-geo': Sparkle,
  'seo-internacional': GlobeHemisphereWest,
  'google-ads-valencia': Target,
  'analitica-web-valencia': ChartLineUp,
  'consultoria-ia-valencia': Brain,
  'automatizacion-de-procesos': Lightning,
  'desarrollo-software-a-medida-valencia': CodeBlock,
  'seo-local-valencia': Storefront,
}

// Icon tile. Always sits on the same line as the card title (.card-head); the glyph moves on hover.
export default function ServiceIcon({ slug, size = 28 }) {
  const Glyph = MAP[slug] || MapPinArea
  return (
    <span className="icon-tile" aria-hidden="true">
      <Glyph size={size} weight="duotone" />
    </span>
  )
}
export { MAP as SERVICE_ICONS }
