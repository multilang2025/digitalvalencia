import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'SEO técnico para tu web'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='SEO técnico para tu web' kicker='SEO técnico · Servicio' lang="es" />, { ...ogSize })
}
