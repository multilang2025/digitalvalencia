import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = "Digital events in Valencia: upcoming dates"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Digital events in Valencia: upcoming dates"} kicker={"Events"} lang="en" />, { ...ogSize })
}
