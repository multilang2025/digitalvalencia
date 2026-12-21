import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = "Configurar Google Analytics 4: pasos para tu web"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Configurar Google Analytics 4: pasos para tu web"} kicker={"Guía · Analítica web"} lang="es" />, { ...ogSize })
}
