import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Precios de SEO y de páginas web en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Precios de SEO y de páginas web en Valencia' kicker='SEO desde 300 € al mes' lang="es" />, { ...ogSize })
}
