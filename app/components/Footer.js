import Link from 'next/link'

const COLS = [
  {
    title: 'Servicios',
    links: [
      ['/servicios/seo-valencia/', 'SEO en Valencia'],
      ['/servicios/seo-tecnico/', 'SEO técnico'],
      ['/servicios/seo-para-ia-geo/', 'SEO para IA (GEO)'],
      ['/servicios/seo-internacional/', 'SEO internacional'],
      ['/servicios/google-ads-valencia/', 'Google Ads'],
      ['/servicios/analitica-web-valencia/', 'Analítica web'],
    ],
  },
  {
    title: 'Recursos',
    links: [
      ['/precios/precio-pagina-web-valencia/', 'Precio página web'],
      ['/ecosistema/ayudas-subvenciones/kit-digital/', 'Kit Digital'],
      ['/guias/', 'Guías'],
      ['/eventos/', 'Eventos'],
    ],
  },
  {
    title: 'Digital Valencia',
    links: [
      ['/presupuesto/', 'Pide una auditoría gratuita'],
      ['/aviso-legal/', 'Aviso legal'],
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
