import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = "Core Web Vitals: qué son y qué valores debe tener tu web"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Core Web Vitals: qué son y qué valores debe tener tu web"} kicker={"Guía · Rendimiento web"} lang="es" />, { ...ogSize })
}
