import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = "Google Ads for your business"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Google Ads for your business"} kicker={"Guide · Advertising"} lang="en" />, { ...ogSize })
}
