import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = "Google Tag Manager: what it is and how to set it up"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Google Tag Manager: what it is and how to set it up"} kicker={"Guide · Web analytics"} lang="en" />, { ...ogSize })
}
