import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = "Set up Google Analytics 4: steps for your website"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Set up Google Analytics 4: steps for your website"} kicker={"Guide · Web analytics"} lang="en" />, { ...ogSize })
}
