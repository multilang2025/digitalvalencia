import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../og-card'

export const alt = "Marketing digital en Valencia: SEO, Google Ads y analítica"
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title={"Marketing digital en Valencia: SEO, Google Ads y analítica"} kicker={"Servicios · Auditoría gratuita"} lang="es" />, { ...ogSize })
}
