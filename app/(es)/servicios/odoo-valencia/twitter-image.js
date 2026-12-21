import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Odoo en Valencia: implantación y mantenimiento'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Odoo en Valencia: implantación y mantenimiento' kicker='Odoo · Servicio' lang="es" />, { ...ogSize })
}
