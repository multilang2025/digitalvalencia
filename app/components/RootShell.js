import { Cormorant_Garamond, Lato, Source_Code_Pro } from 'next/font/google'
import GoogleAnalytics from '../GoogleAnalytics'
import ConsentByLang from './ConsentByLang'
import ProtoBar from './ProtoBar'
import Header from './Header'
import Footer from './Footer'
import OrganizationJsonLd from './OrganizationJsonLd'
import ScrollReveal from './ScrollReveal'
import '../globals.css'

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

// One root layout per language ((es) and (en) route groups) so the server HTML carries the right <html lang>.
export default function RootShell({ lang, children }) {
  return (
    <html lang={lang} suppressHydrationWarning className={`${cormorant.variable} ${lato.variable} ${sourceCode.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('dv-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}" }} />
        <GoogleAnalytics />
        <OrganizationJsonLd />
      </head>
      <body>
        <ProtoBar />
        <Header />
        {children}
        <Footer />
        <ConsentByLang />
        <ScrollReveal />
      </body>
    </html>
  )
}
