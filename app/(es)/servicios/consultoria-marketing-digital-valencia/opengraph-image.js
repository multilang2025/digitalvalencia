import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Consultoría de marketing digital en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Consultoría de marketing digital en Valencia' kicker='Consultoría de marketing · Servicio' lang="es" />, { ...ogSize })
}
