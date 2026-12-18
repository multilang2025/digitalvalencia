import GoogleAnalytics from './GoogleAnalytics'
import ConsentBanner from './ConsentBanner'

export const metadata = {
  title: 'Digital Valencia',
  description: 'Digital Valencia — próximamente.',
  robots: { index: false, follow: false },
  // Search-engine ownership verification (public codes, keep after launch)
  verification: { other: { 'msvalidate.01': 'E272FFC669ED9DC1DECA4D58A67CE372' } },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <GoogleAnalytics />
      </head>
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#0b1220', color: '#f5f7fa' }}>
        {children}
        <ConsentBanner lang="es" />
      </body>
    </html>
  )
}
