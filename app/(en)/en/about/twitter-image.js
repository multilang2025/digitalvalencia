import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Who is behind Digital Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Who is behind Digital Valencia' kicker='About' lang="en" />, { ...ogSize })
}
