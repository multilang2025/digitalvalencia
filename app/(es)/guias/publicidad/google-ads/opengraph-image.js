import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = "Google Ads para tu negocio"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Google Ads para tu negocio"} kicker={"Guía · Publicidad"} lang="es" />, { ...ogSize })
}
