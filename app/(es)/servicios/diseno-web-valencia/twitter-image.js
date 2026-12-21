import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Diseño web en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Diseño web en Valencia' kicker='Diseño web · Servicio' lang="es" />, { ...ogSize })
}
