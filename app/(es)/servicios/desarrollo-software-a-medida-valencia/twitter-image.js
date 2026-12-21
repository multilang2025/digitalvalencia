import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = "Software a medida en Valencia"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Software a medida en Valencia"} kicker={"Software a medida · Servicio"} lang="es" />, { ...ogSize })
}
