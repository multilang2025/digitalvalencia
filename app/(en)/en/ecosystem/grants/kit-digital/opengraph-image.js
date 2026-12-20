import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../../og-card'

export const alt = 'Kit Digital: grant amounts and status'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Kit Digital: grant amounts and status' kicker='Grants guide' lang="en" />, { ...ogSize })
}
