import Link from 'next/link'
import { Menu, FileText } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import Cta from './Cta'

export const NAV = [
  { href: '/servicios/', label: 'Servicios' },
  { href: '/precios/precio-pagina-web-valencia/', label: 'Precios' },
  { href: '/ecosistema/ayudas-subvenciones/kit-digital/', label: 'Kit Digital' },
  { href: '/guias/', label: 'Guías' },
  { href: '/eventos/', label: 'Eventos' },
]

function LangSwitcher() {
  // Scope is ES + EN (docs/03). EN section doesn't exist yet: shown, not linked.
  return (
    <div className="lang" aria-label="Idioma">
      <span aria-current="true">ES</span>
      <span title="Próximamente">EN</span>
    </div>
  )
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="logo" aria-label="Digital Valencia, inicio">
          <Logo size={38} />
          <span className="logo-text">Digital <span>Valencia</span></span>
        </Link>
        <nav className="nav" aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <LangSwitcher />
        <ThemeToggle />
        <Cta href="/presupuesto/" icon={FileText} arrow={false}>
          Pide presupuesto
        </Cta>
        <details className="mobile-menu">
          <summary className="btn btn-outline menu-btn" aria-label="Abrir menú">
            <Menu size={18} strokeWidth={2} aria-hidden="true" />
            <span>Menú</span>
          </summary>
          <nav className="mobile-nav" aria-label="Móvil">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <Link href="/presupuesto/">Pide presupuesto</Link>
            <div className="mobile-theme"><span className="small muted">Apariencia</span><ThemeToggle /></div>
          </nav>
        </details>
      </div>
    </header>
  )
}
