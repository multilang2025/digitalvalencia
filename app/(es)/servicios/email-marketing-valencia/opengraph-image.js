import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Email marketing para empresas de Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Email marketing para empresas de Valencia' kicker='Email marketing · Servicio' lang="es" />, { ...ogSize })
}
