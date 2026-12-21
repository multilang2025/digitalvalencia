import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = "Consultoría de IA en Valencia"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Consultoría de IA en Valencia"} kicker={"Consultoría de IA · Servicio"} lang="es" />, { ...ogSize })
}
