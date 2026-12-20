import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Ayudas para digitalizar tu pyme'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Ayudas para digitalizar tu pyme' kicker='Guía de ayudas' lang="es" />, { ...ogSize })
}
