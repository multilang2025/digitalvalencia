import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = "Google Business Profile: how to optimise your listing"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Google Business Profile: how to optimise your listing"} kicker={"Guide · Local SEO"} lang="en" />, { ...ogSize })
}
