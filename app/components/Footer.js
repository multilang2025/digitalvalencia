'use client'

import Link from 'next/link'
import useLang from './useLang'

const COLS_EN = [
  {
    title: 'Services',
    links: [
      ['/en/services/seo-valencia/', 'SEO in Valencia'],
      ['/en/services/technical-seo/', 'Technical SEO'],
      ['/en/services/ai-seo-geo/', 'SEO for AI (GEO)'],
      ['/en/services/international-seo/', 'International SEO'],
      ['/en/services/google-ads-valencia/', 'Google Ads'],
      ['/en/services/web-analytics-valencia/', 'Web analytics'],
    ],
  },
  {
    title: 'Digital Valencia',
    links: [
      ['/en/quote/', 'Book a free audit'],
      ['/', 'Español'],
      ['/aviso-legal/', 'Legal notice (ES)'],
      ['/politica-de-privacidad/', 'Privacy (ES)'],
    ],
  },
]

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
  const lang = useLang()
  const cols = lang === 'en' ? COLS_EN : COLS
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="grid grid-4">
          {cols.map((c) => (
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
            © {new Date().getFullYear()} Digital Valencia · {lang === 'en' ? 'A project of the' : 'Un proyecto del'} <a href="https://betranslated.es/">{lang === 'en' ? 'BeTranslated group' : 'grupo BeTranslated'}</a>
          </span>
          <span className="row" style={{ gap: 16 }}>
            <Link href="/aviso-legal/">{lang === 'en' ? 'Legal notice' : 'Aviso legal'}</Link>
            <Link href="/politica-de-privacidad/">{lang === 'en' ? 'Privacy' : 'Privacidad'}</Link>
            <Link href="/politica-de-cookies/">Cookies</Link>
          </span>
          <span>ES · EN</span>
        </div>
      </div>
    </footer>
  )
}
