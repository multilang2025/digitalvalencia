import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = "Google Tag Manager: qué es y cómo configurarlo"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Google Tag Manager: qué es y cómo configurarlo"} kicker={"Guía · Analítica web"} lang="es" />, { ...ogSize })
}
