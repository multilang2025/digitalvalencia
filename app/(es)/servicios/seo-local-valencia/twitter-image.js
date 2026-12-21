import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = "SEO local en Valencia"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"SEO local en Valencia"} kicker={"SEO local · Servicio"} lang="es" />, { ...ogSize })
}
