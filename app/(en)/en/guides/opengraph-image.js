import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Digital marketing guides'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Digital marketing guides' kicker='Guides for companies in Valencia' lang="en" />, { ...ogSize })
}
