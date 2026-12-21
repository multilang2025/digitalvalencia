import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = 'Digital nomad in Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Digital nomad in Valencia' kicker='What daily work life is like' lang="en" />, { ...ogSize })
}
