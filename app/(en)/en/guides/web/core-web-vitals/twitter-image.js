import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = "Core Web Vitals: what they are and what values to aim for"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Core Web Vitals: what they are and what values to aim for"} kicker={"Guide · Web performance"} lang="en" />, { ...ogSize })
}
