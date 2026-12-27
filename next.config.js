/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // required by the Dockerfile — do not remove
  // Year shown in the footer until the browser replaces it with the current one (app/components/FooterYear.js).
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
  trailingSlash: true, // URL plan in docs/02 uses /section/page/
  skipTrailingSlashRedirect: true, // Next's built-in slash redirect is a 308; proxy.js adds the slash with a 301
  images: { loader: 'custom', loaderFile: './app/image-loader.js', deviceSizes: [480, 640, 828, 1080, 1376, 1600], imageSizes: [96, 192] },
  // Older tools guess this address for the Apple icon: serve app/apple-icon.png there (no redirect, no second copy).
  async rewrites() {
    return [{ source: '/apple-touch-icon.png', destination: '/apple-icon.png' }]
  },
  // Legacy URLs that still have backlinks (Ahrefs, docs/01 + seo/legacy-redirects.csv).
  async redirects() {
    const r = (source, destination) => ({ source, destination, statusCode: 301 }) // HARD RULE: always 301 (never permanent:true = 308)
    return [
      r('/diva.html', '/eventos/'),
      r('/eventos/analisis-web-2016-no-sin-gtm/', '/guias/analitica-web/google-tag-manager/'),
      r('/eventos/novedades-google-adwords/', '/guias/publicidad/google-ads/'),
      r('/eventos/novedades-en-google-adwords/', '/guias/publicidad/google-ads/'),
      r('/eventos/taller-seo-valencia/', '/servicios/seo-valencia/'),
      r('/noticias/taller-seo-valencia/', '/servicios/seo-valencia/'),
      r('/digital-valencia/taller-seo-valencia-abril/', '/servicios/seo-valencia/'),
      r('/eventos/marketing-digital-en-realidad-virtual-y-startups/', '/ecosistema/startups-valencia/'),
      // Former organisers' profile pages: never recreated (no people pages for third parties).
      r('/organizadores/:path*', '/eventos/'),
      // Directory removed (site is now our own agency site): old URLs go to the SEO service page.
      r('/directorio/', '/servicios/'),
      r('/directorio/:path*', '/servicios/'),
      r('/noticias/:path*', '/'),
      // Old event pages that were never recreated: anything under /eventos/ except the pages that exist today.
      r('/eventos/:slug((?!valencia-digital-summit)[^/]+)/', '/eventos/'),
      // Images moved to Supabase (2026-12-21).
      r('/images/guides/:name.jpg', '/img/guides/:name-1600.webp'),
      r('/images/mike-bastin.jpg', '/img/mike-bastin-389.webp'),
      // Old HTML sitemap addresses.
      r('/sitemap/', '/mapa-del-sitio/'),
      r('/mapa-del-sitio.html', '/mapa-del-sitio/'),
    ]
  },
}
module.exports = nextConfig
