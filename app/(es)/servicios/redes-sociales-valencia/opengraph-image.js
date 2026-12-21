import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Gestión de redes sociales en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Gestión de redes sociales en Valencia' kicker='Redes sociales · Servicio' lang="es" />, { ...ogSize })
}
