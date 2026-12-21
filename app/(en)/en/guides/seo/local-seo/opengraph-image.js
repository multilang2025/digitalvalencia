import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = "Local SEO: how to show up when customers search nearby"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Local SEO: how to show up when customers search nearby"} kicker={"Guide · Local SEO"} lang="en" />, { ...ogSize })
}
