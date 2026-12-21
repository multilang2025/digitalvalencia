import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Agencia de publicidad online en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Agencia de publicidad online en Valencia' kicker='Publicidad online · Servicio' lang="es" />, { ...ogSize })
}
