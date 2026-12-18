import { Cormorant_Garamond, Lato, Source_Code_Pro } from 'next/font/google'
import GoogleAnalytics from './GoogleAnalytics'
import ConsentBanner from './ConsentBanner'
import Header from './components/Header'
import Footer from './components/Footer'
import OrganizationJsonLd from './components/OrganizationJsonLd'
import ScrollReveal from './components/ScrollReveal'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})
const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
  display: 'swap',
})
const sourceCode = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-source-code',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://digitalvalencia.com'),
  title: {
    default: 'Digital Valencia: todo lo digital en Valencia, explicado y comparado',
    template: '%s | Digital Valencia',
  },
  description:
    'Guía independiente para hacer negocio digital en Valencia: precios, agencias, Kit Digital y eventos.',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'Digital Valencia',
    locale: 'es_ES',
  },
  twitter: { card: 'summary_large_image' },
  // Search-engine ownership verification (public codes, keep after launch)
  verification: { other: { 'msvalidate.01': 'E272FFC669ED9DC1DECA4D58A67CE372' } },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${lato.variable} ${sourceCode.variable}`}>
      <head>
        <GoogleAnalytics />
        <OrganizationJsonLd />
      </head>
      <body>
        <div className="proto-bar" role="note">
          Prototipo de diseño: los datos, precios y fichas que ves son de ejemplo y aún no están verificados.
        </div>
        <Header />
        {children}
        <Footer />
        <ConsentBanner lang="es" />
        <ScrollReveal />
      </body>
    </html>
  )
}
