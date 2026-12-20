import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Analítica web: GA4 y Tag Manager'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Analítica web: GA4 y Tag Manager' kicker='Analítica · Servicio' lang="es" />, { ...ogSize })
}
