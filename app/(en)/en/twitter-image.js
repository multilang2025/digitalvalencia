import { ImageResponse } from 'next/og'
import { OgCard, ogAlt, ogSize } from '../../og-card'

export const alt = ogAlt
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard />, { ...ogSize })
}
