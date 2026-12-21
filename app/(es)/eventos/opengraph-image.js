import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../og-card'

export const alt = "Eventos digitales en Valencia: próximas citas"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Eventos digitales en Valencia: próximas citas"} kicker={"Eventos"} lang="es" />, { ...ogSize })
}
