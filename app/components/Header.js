import Link from 'next/link'

export const NAV = [
  { href: '/servicios/seo-valencia/', label: 'Servicios' },
  { href: '/precios/precio-pagina-web-valencia/', label: 'Precios' },
  { href: '/directorio/', label: 'Directorio' },
  { href: '/ecosistema/ayudas-subvenciones/kit-digital/', label: 'Kit Digital' },
  { href: '/guias/', label: 'Guías' },
  { href: '/eventos/', label: 'Eventos' },
]

function LangSwitcher() {
  // EN and VA sections don't exist yet (docs/03-language-strategy.md): shown, not linked.
  return (
    <div className="lang" aria-label="Idioma">
      <span aria-current="true">ES</span>
      <span title="Próximamente">EN</span>
      <span title="Pròximament">VA</span>
    </div>
  )
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="logo">
          Digital <span>Valencia</span>
        </Link>
        <nav className="nav" aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <LangSwitcher />
        <Link href="/presupuesto/" className="btn btn-accent">
          Pide presupuesto
        </Link>
        <details className="mobile-menu">
          <summary className="btn btn-outline menu-btn" aria-label="Abrir menú">
            Menú
          </summary>
          <nav className="mobile-nav" aria-label="Móvil">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <Link href="/presupuesto/">Pide presupuesto</Link>
          </nav>
        </details>
      </div>
    </header>
  )
}
