import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../og-card'

export const alt = 'Guías de marketing digital'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Guías de marketing digital' kicker='Guías para empresas de Valencia' lang="es" />, { ...ogSize })
}
