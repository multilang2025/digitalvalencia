import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Branding e identidad de marca en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Branding e identidad de marca en Valencia' kicker='Branding · Servicio' lang="es" />, { ...ogSize })
}
