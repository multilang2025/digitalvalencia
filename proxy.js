import { NextResponse } from 'next/server'

// HARD RULE: every redirect is a 301 (never 302/307/308).
// Next's built-in trailing-slash redirect is a 308, so it is disabled in next.config.js
// (skipTrailingSlashRedirect) and done here: /page -> /page/ with a 301.
export function proxy(request) {
  const { pathname, search } = request.nextUrl
  const last = pathname.split('/').pop()
  // Social card images (opengraph-image-<hash>, twitter-image-<hash>) are served as-is at any depth: no extra redirect hop for crawlers.
  const isCard = /^(opengraph|twitter)-image/.test(last)
  if (!pathname.endsWith('/') && !last.includes('.') && !isCard) {
    // Plain Response: NextResponse.redirect re-normalises the slash away.
    // Build the address from the public host (behind the VPS proxy request.url can be the internal one).
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host')
    const proto = (request.headers.get('x-forwarded-proto') || request.nextUrl.protocol.replace(':', '')).split(',')[0]
    return new Response(null, { status: 301, headers: { Location: `${proto}://${host}${pathname}/${search}` } })
  }
  return NextResponse.next()
}

export const config = {
  // Skip Next internals, generated social images and any path whose last segment has a dot (files).
  matcher: ['/((?!_next/|api/|opengraph-image|twitter-image).*)'],
}
