import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Tiendas online y ecommerce en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Tiendas online y ecommerce en Valencia' kicker='Tienda online · Servicio' lang="es" />, { ...ogSize })
}
