import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = "Automatización de procesos con IA"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Automatización de procesos con IA"} kicker={"Automatización · Servicio"} lang="es" />, { ...ogSize })
}
