import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Google Ads en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Google Ads en Valencia' kicker='Publicidad · Servicio' lang="es" />, { ...ogSize })
}
