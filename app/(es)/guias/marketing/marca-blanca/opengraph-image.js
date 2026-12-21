import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = 'Marca blanca o trato directo'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Marca blanca o trato directo' kicker='Quién hace tu marketing' lang="es" />, { ...ogSize })
}
