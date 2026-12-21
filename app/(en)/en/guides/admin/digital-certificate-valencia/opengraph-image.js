import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = 'Digital certificate in Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Digital certificate in Valencia' kicker='How to get it, step by step' lang="en" />, { ...ogSize })
}
