import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Generación de leads para empresas de Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Generación de leads para empresas de Valencia' kicker='Generación de leads · Servicio' lang="es" />, { ...ogSize })
}
