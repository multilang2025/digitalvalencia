import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = 'SEO and website prices in Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='SEO and website prices in Valencia' kicker='SEO from €300 a month' lang="en" />, { ...ogSize })
}
