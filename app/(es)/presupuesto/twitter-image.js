import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../og-card'

export const alt = "Pide presupuesto o una auditoría gratuita"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Pide presupuesto o una auditoría gratuita"} kicker={"Auditoría gratuita de 20 minutos"} lang="es" />, { ...ogSize })
}
