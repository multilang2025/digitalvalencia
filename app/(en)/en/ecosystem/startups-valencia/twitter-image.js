import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = "Startups in Valencia: accelerators, spaces and events"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Startups in Valencia: accelerators, spaces and events"} kicker={"Ecosystem"} lang="en" />, { ...ogSize })
}
