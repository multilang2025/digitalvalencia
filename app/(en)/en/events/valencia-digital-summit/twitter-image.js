import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = 'Valencia Digital Summit 2027'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Valencia Digital Summit 2027' kicker='20 and 21 October 2027' lang="en" />, { ...ogSize })
}
