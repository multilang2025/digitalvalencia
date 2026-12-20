'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, FileText, Globe, ChevronDown, Phone, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import Cta from './Cta'
import { SERVICE_ICONS } from './ServiceIcon'
import { NAV_SERVICES } from '../data/nav-services'
import { OWNER } from '../data/legal'
import { langOf, altPath } from '../data/i18n'

export const NAV = {
  es: [
    { href: '/servicios/', label: 'Servicios', sub: true },
    { href: '/precios/precio-pagina-web-valencia/', label: 'Precios' },
    { href: '/ecosistema/ayudas-subvenciones/kit-digital/', label: 'Kit Digital' },
    { href: '/guias/', label: 'Guías' },
    { href: '/eventos/', label: 'Eventos' },
  ],
  en: [
    { href: '/en/services/', label: 'Services', sub: true },
    { href: '/en/pricing/website-cost-valencia/', label: 'Pricing' },
    { href: '/en/ecosystem/grants/kit-digital/', label: 'Kit Digital' },
    { href: '/en/guides/', label: 'Guides' },
    { href: '/en/events/', label: 'Events' },
  ],
}
const T = {
  es: { cta: 'Pide presupuesto', quote: '/presupuesto/', menu: 'Menú', open: 'Abrir menú', close: 'Cerrar menú', mobile: 'Móvil', main: 'Principal', theme: 'Apariencia', home: 'Digital Valencia, inicio', lang: 'Idioma', other: 'English', call: 'Llamar', chat: 'Escríbenos por WhatsApp', all: 'Todos los servicios', book: 'Pide presupuesto' },
  en: { cta: 'Get a quote', quote: '/en/quote/', menu: 'Menu', open: 'Open menu', close: 'Close menu', mobile: 'Mobile', main: 'Main', theme: 'Appearance', home: 'Digital Valencia, home', lang: 'Language', other: 'Español', call: 'Call us', chat: 'Message us on WhatsApp', all: 'All services', book: 'Get a quote' },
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
  const services = NAV_SERVICES[lang]
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
    <header className="site-header">
      <div className="container">
        <Link href={lang === 'en' ? '/en/' : '/'} className="logo" aria-label={t.home}>
          <Logo size={36} />
          <span className="logo-text">Digital <span>Valencia</span></span>
        </Link>
        <nav className="nav" aria-label={t.main}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <LangSwitcher lang={lang} pathname={pathname} />
        <ThemeToggle />
        <Cta href={t.quote} icon={FileText} arrow={false}>{t.cta}</Cta>

        <div className="mobile-actions">
          <Link href={t.quote} className="icon-btn icon-btn-accent" aria-label={t.cta}><FileText size={20} strokeWidth={1.9} aria-hidden="true" /></Link>
          <Link href={altPath(pathname)} className="icon-btn" aria-label={t.other} hrefLang={lang === 'es' ? 'en' : 'es-ES'}><Globe size={20} strokeWidth={1.9} aria-hidden="true" /></Link>
          <button type="button" className="icon-btn" aria-label={t.open} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)}>
            <Menu size={22} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>

      <div className={`drawer-backdrop${open ? ' is-open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside id="drawer" className={`drawer${open ? ' is-open' : ''}`} aria-label={t.mobile} aria-hidden={!open} inert={!open}>
        <div className="drawer-top">
          <span className="logo-text">Digital <span>Valencia</span></span>
          <button type="button" className="icon-btn icon-btn-round" aria-label={t.close} onClick={() => setOpen(false)}>
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <nav className="drawer-nav">
          {nav.map((n) => n.sub ? (
            <div key={n.href} className="drawer-group">
              <button type="button" className="drawer-row" aria-expanded={sub} onClick={() => setSub(!sub)}>
                <span>{n.label}</span>
                <ChevronDown size={18} strokeWidth={2} aria-hidden="true" className={sub ? 'is-flipped' : ''} />
              </button>
              {sub && (
                <div className="drawer-sub">
                  {services.map(([href, label, slug]) => {
                    const Glyph = SERVICE_ICONS[slug]
                    return <Link key={href} href={href}>{Glyph && <Glyph size={18} strokeWidth={1.9} aria-hidden="true" />}<span>{label}</span></Link>
                  })}
                  <Link href={n.href} className="drawer-all"><span>{t.all}</span></Link>
                </div>
              )}
            </div>
          ) : (
            <Link key={n.href} href={n.href} className="drawer-row"><span>{n.label}</span></Link>
          ))}
        </nav>
        <div className="drawer-foot">
          <a href={OWNER.phoneHref} className="drawer-phone"><Phone size={18} strokeWidth={1.9} aria-hidden="true" /><span>{OWNER.phone}</span></a>
          <Cta href={t.quote} icon={FileText} className="btn-block">{t.book}</Cta>
          <a href={OWNER.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-block"><MessageCircle size={18} strokeWidth={1.9} aria-hidden="true" /><span>{t.chat}</span></a>
          <div className="mobile-theme"><span className="small muted">{t.theme}</span><ThemeToggle /></div>
        </div>
      </aside>
    </>
  )
}
