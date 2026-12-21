import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = "SEO local: cómo aparecer cuando te buscan cerca"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"SEO local: cómo aparecer cuando te buscan cerca"} kicker={"Guía · SEO local"} lang="es" />, { ...ogSize })
}
