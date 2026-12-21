import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../og-card'

export const alt = 'Quién está detrás de Digital Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Quién está detrás de Digital Valencia' kicker='Sobre nosotros' lang="es" />, { ...ogSize })
}
