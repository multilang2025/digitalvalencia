import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = 'Certificado digital en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Certificado digital en Valencia' kicker='Cómo sacarlo paso a paso' lang="es" />, { ...ogSize })
}
