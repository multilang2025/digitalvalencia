import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Servicio de SEO en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Servicio de SEO en Valencia' kicker='SEO · Servicio' lang="es" />, { ...ogSize })
}
