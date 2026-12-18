import Link from 'next/link'

const COLS = [
  {
    title: 'Servicios',
    links: [
      ['/servicios/seo-valencia/', 'SEO en Valencia'],
      ['/servicios/diseno-web-valencia/', 'Diseño web'],
      ['/servicios/google-ads-valencia/', 'Google Ads'],
      ['/servicios/redes-sociales-valencia/', 'Redes sociales'],
    ],
  },
  {
    title: 'Precios',
    links: [
      ['/precios/precio-pagina-web-valencia/', 'Precio página web'],
      ['/precios/precio-seo/', 'Precio SEO'],
      ['/precios/precio-google-ads/', 'Precio Google Ads'],
      ['/precios/precio-tienda-online/', 'Precio tienda online'],
    ],
  },
  {
    title: 'Ecosistema',
    links: [
      ['/directorio/', 'Directorio de agencias'],
      ['/ecosistema/ayudas-subvenciones/kit-digital/', 'Kit Digital'],
      ['/eventos/', 'Eventos'],
      ['/guias/', 'Guías'],
    ],
  },
  {
    title: 'Digital Valencia',
    links: [
      ['/sobre-nosotros/', 'Sobre nosotros'],
      ['/metodologia/', 'Metodología'],
      ['/contacto/', 'Contacto'],
      ['/presupuesto/', 'Pide presupuesto'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="grid grid-4">
          {COLS.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom row between">
          <span>
            © {new Date().getFullYear()} Digital Valencia · Un proyecto del <a href="https://betranslated.es/">grupo BeTranslated</a>
          </span>
          <span className="row" style={{ gap: 16 }}>
            <Link href="/aviso-legal/">Aviso legal</Link>
            <Link href="/politica-de-privacidad/">Privacidad</Link>
            <Link href="/politica-de-cookies/">Cookies</Link>
          </span>
          <span>ES · EN</span>
        </div>
      </div>
    </footer>
  )
}
