import { ASSETS } from '../../data/images'

// Site images are stored in Supabase but delivered from our own domain: a second domain costs phones an extra
// connection before the main image can start. Cloudflare then keeps each file at the edge for a year.
const ALLOWED = /^((guides|services)\/)?[a-z0-9-]+-\d+\.webp$/

export async function GET(_request, { params }) {
  const path = (await params).path.join('/')
  if (!ALLOWED.test(path)) return new Response('Not found', { status: 404 })
  const file = await fetch(`${ASSETS}/img/${path}`, { cache: 'force-cache' })
  if (!file.ok) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  return new Response(await file.arrayBuffer(), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' },
  })
}
