import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = "Digital marketing in Valencia: SEO, Google Ads and analytics"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Digital marketing in Valencia: SEO, Google Ads and analytics"} kicker={"Services · Free audit"} lang="en" />, { ...ogSize })
}
