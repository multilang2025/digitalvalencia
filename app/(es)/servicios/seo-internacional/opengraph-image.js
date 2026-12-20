import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'SEO internacional y multilingüe'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='SEO internacional y multilingüe' kicker='SEO internacional · Servicio' lang="es" />, { ...ogSize })
}
