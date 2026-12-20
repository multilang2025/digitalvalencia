import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../og-card'

export const alt = 'Digital Valencia: SEO agency in Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='SEO agency in Valencia' kicker='Free audit · SEO from €300 a month' lang="en" />, { ...ogSize })
}
