import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = 'Digitalisation grants for Valencia SMEs'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Digitalisation grants for Valencia SMEs' kicker='Grants guide' lang="en" />, { ...ogSize })
}
