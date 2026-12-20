import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = 'Startup accelerators in Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Startup accelerators in Valencia' kicker='Ecosystem' lang="en" />, { ...ogSize })
}
