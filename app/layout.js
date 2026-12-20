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
    'Agencia de marketing digital en Valencia: te ayudamos en la transformación digital de tu empresa con SEO, web, publicidad y analítica.',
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
    <html lang="es" suppressHydrationWarning className={`${cormorant.variable} ${lato.variable} ${sourceCode.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('dv-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}" }} />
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
