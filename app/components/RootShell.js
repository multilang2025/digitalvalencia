import { Bricolage_Grotesque, Onest, Geist_Mono } from 'next/font/google'
import GoogleAnalytics from '../GoogleAnalytics'
import ConsentByLang from './ConsentByLang'
import ProtoBar from './ProtoBar'
import Header from './Header'
import Footer from './Footer'
import MobileBar from './MobileBar'
import OrganizationJsonLd from './OrganizationJsonLd'
import ScrollReveal from './ScrollReveal'
import '../globals.css'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})
const body = Onest({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
  display: 'swap',
})
const mono = Geist_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-mono',
  display: 'swap',
})

// One root layout per language ((es) and (en) route groups) so the server HTML carries the right <html lang>.
export default function RootShell({ lang, children }) {
  return (
    <html lang={lang} suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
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
        <MobileBar />
        <ConsentByLang />
        <ScrollReveal />
      </body>
    </html>
  )
}
