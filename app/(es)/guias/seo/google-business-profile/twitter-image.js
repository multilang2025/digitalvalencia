import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = "Google Business Profile: cómo optimizar tu ficha"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Google Business Profile: cómo optimizar tu ficha"} kicker={"Guía · SEO local"} lang="es" />, { ...ogSize })
}
