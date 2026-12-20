import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../og-card'

export const alt = 'Digital Valencia: agencia SEO en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Agencia SEO en Valencia' kicker='Auditoría gratuita · SEO desde 300 € al mes' lang="es" />, { ...ogSize })
}
