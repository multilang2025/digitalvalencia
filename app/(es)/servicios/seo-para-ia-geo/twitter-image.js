import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'SEO para IA: que ChatGPT te nombre'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='SEO para IA: que ChatGPT te nombre' kicker='SEO para IA (GEO) · Servicio' lang="es" />, { ...ogSize })
}
