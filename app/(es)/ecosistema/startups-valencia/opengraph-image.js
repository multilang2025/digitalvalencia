import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = "Startups en Valencia: aceleradoras, espacios y eventos"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Startups en Valencia: aceleradoras, espacios y eventos"} kicker={"Ecosistema"} lang="es" />, { ...ogSize })
}
