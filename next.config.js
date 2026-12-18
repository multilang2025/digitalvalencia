/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // required by the Dockerfile — do not remove
  trailingSlash: true, // URL plan in docs/02 uses /section/page/
  async headers() {
    // Placeholder phase: keep the whole site out of search indexes.
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
  },
}
module.exports = nextConfig
