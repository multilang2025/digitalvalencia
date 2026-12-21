import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../og-card'

export const alt = 'Asesoría en transformación digital en Valencia'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(<OgCard title='Asesoría en transformación digital en Valencia' kicker='Transformación digital · Servicio' lang="es" />, { ...ogSize })
}
