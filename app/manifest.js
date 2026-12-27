// Web manifest: gives Android its home screen icons. display 'browser' keeps the site a normal web page, not an app.
export default function manifest() {
  return {
    name: 'Digital Valencia',
    short_name: 'Digital Valencia',
    start_url: '/',
    display: 'browser',
    background_color: '#160E26',
    theme_color: '#160E26',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/brand/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
