import { ImageResponse } from 'next/og'
import sharp from 'sharp'
import { OgCard, ogSize, ogFonts } from '../../og-card'
import { CARD_PATHS, cardFor } from '../../data/og-cards'

// /og/<page path>.jpg: every card is drawn once at build time and served as a static file.
// JPEG because the photo makes a PNG weigh over 500 KB, more than WhatsApp reliably previews.
export const dynamic = 'force-static'
export const dynamicParams = false

const cards = () => CARD_PATHS.map(cardFor)
const segments = (url) => url.replace('/og/', '').split('/')

export function generateStaticParams() {
  return cards().map((c) => ({ path: segments(c.url) }))
}

export async function GET(_request, { params }) {
  const { path } = await params
  const card = cards().find((c) => c.url === `/og/${path.join('/')}`)
  const png = new ImageResponse(<OgCard {...card} />, { ...ogSize, fonts: ogFonts() })
  const jpg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer()
  return new Response(jpg, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' } })
}
