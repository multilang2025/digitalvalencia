'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, FileText } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import Cta from './Cta'
import { langOf, altPath } from '../data/i18n'

export const NAV = {
  es: [
    { href: '/servicios/', label: 'Servicios' },
    { href: '/precios/precio-pagina-web-valencia/', label: 'Precios' },
    { href: '/ecosistema/ayudas-subvenciones/kit-digital/', label: 'Kit Digital' },
    { href: '/guias/', label: 'Guías' },
    { href: '/eventos/', label: 'Eventos' },
  ],
  en: [
    { href: '/en/services/', label: 'Services' },
    { href: '/en/services/seo-valencia/', label: 'SEO' },
    { href: '/en/services/ai-seo-geo/', label: 'SEO for AI' },
    { href: '/en/services/google-ads-valencia/', label: 'Google Ads' },
  ],
}
const T = {
  es: { cta: 'Pide presupuesto', quote: '/presupuesto/', menu: 'Menú', open: 'Abrir menú', mobile: 'Móvil', main: 'Principal', theme: 'Apariencia', home: 'Digital Valencia, inicio', lang: 'Idioma' },
  en: { cta: 'Get a quote', quote: '/en/quote/', menu: 'Menu', open: 'Open menu', mobile: 'Mobile', main: 'Main', theme: 'Appearance', home: 'Digital Valencia, home', lang: 'Language' },
}

function LangSwitcher({ lang, pathname }) {
  const other = altPath(pathname)
  return (
    <div className="lang" aria-label={T[lang].lang}>
      {lang === 'es' ? <span aria-current="true">ES</span> : <Link href={other} hrefLang="es-ES" lang="es">ES</Link>}
      {lang === 'en' ? <span aria-current="true">EN</span> : <Link href={other} hrefLang="en" lang="en">EN</Link>}
    </div>
  )
}

export default function Header() {
  const pathname = usePathname() || '/'
  const lang = langOf(pathname)
  const t = T[lang]
  const nav = NAV[lang]
  return (
    <header className="site-header">
      <div className="container">
        <Link href={lang === 'en' ? '/en/' : '/'} className="logo" aria-label={t.home}>
          <Logo size={38} />
          <span className="logo-text">Digital <span>Valencia</span></span>
        </Link>
        <nav className="nav" aria-label={t.main}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <LangSwitcher lang={lang} pathname={pathname} />
        <ThemeToggle />
        <Cta href={t.quote} icon={FileText} arrow={false}>
          {t.cta}
        </Cta>
        <details className="mobile-menu">
          <summary className="btn btn-outline menu-btn" aria-label={t.open}>
            <Menu size={18} strokeWidth={2} aria-hidden="true" />
            <span>{t.menu}</span>
          </summary>
          <nav className="mobile-nav" aria-label={t.mobile}>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <Link href={t.quote}>{t.cta}</Link>
            <Link href={altPath(pathname)}>{lang === 'es' ? 'English' : 'Español'}</Link>
            <div className="mobile-theme"><span className="small muted">{t.theme}</span><ThemeToggle /></div>
          </nav>
        </details>
      </div>
    </header>
  )
}
