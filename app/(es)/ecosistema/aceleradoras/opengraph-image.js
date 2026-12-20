import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Aceleradoras de startups en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Aceleradoras de startups en Valencia' kicker='Ecosistema' lang="es" />, { ...ogSize })
}
