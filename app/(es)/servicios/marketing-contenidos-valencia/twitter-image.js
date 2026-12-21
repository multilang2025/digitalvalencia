import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Marketing de contenidos en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Marketing de contenidos en Valencia' kicker='Marketing de contenidos · Servicio' lang="es" />, { ...ogSize })
}
