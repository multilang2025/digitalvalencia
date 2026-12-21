import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = "Request a quote or a free audit"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Request a quote or a free audit"} kicker={"Free 20-minute audit"} lang="en" />, { ...ogSize })
}
