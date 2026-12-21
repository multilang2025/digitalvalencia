import { MapPinArea, GearSix, Sparkle, GlobeHemisphereWest, Target, ChartLineUp, Brain, Lightning, CodeBlock, Storefront, Browser, PuzzlePiece, Compass, ArrowsClockwise, Megaphone, ShoppingCart, ChatsCircle, Funnel, PenNib, Article, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr'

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
  'diseno-web-valencia': Browser,
  'odoo-valencia': PuzzlePiece,
  'consultoria-marketing-digital-valencia': Compass,
  'consultoria-transformacion-digital': ArrowsClockwise,
  'agencia-publicidad-valencia': Megaphone,
  'tienda-online-valencia': ShoppingCart,
  'redes-sociales-valencia': ChatsCircle,
  'generacion-leads-valencia': Funnel,
  'branding-valencia': PenNib,
  'marketing-contenidos-valencia': Article,
  'email-marketing-valencia': EnvelopeSimple,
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
