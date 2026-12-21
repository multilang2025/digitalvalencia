'use client'

import Link from 'next/link'
import useLang from './useLang'
import { OWNER } from '../data/legal'

const COLS_EN = [
  {
    title: 'Services',
    links: [
      ['/en/services/seo-valencia/', 'SEO service'],
      ['/en/services/technical-seo/', 'Technical SEO'],
      ['/en/services/ai-seo-geo/', 'SEO for AI (GEO)'],
      ['/en/services/international-seo/', 'International SEO'],
      ['/en/services/google-ads-valencia/', 'Google Ads'],
      ['/en/services/web-analytics-valencia/', 'Web analytics'],
      ['/en/services/local-seo-valencia/', 'Local SEO'],
      ['/en/services/ai-consulting-valencia/', 'AI consulting'],
      ['/en/services/process-automation/', 'Process automation'],
      ['/en/services/custom-software-valencia/', 'Custom software'],
      ['/en/services/web-design-valencia/', 'Web design'],
      ['/en/services/odoo-valencia/', 'Odoo'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['/en/pricing/website-cost-valencia/', 'SEO and website prices'],
      ['/en/ecosystem/grants/kit-digital/', 'Kit Digital'],
      ['/en/guides/', 'Guides'],
      ['/en/events/', 'Events'],
    ],
  },
  {
    title: 'Digital Valencia',
    links: [
      ['/en/quote/', 'Book a free audit'],
      ['/', 'Español'],
      ['/en/legal-notice/', 'Legal notice'],
      ['/en/privacy-policy/', 'Privacy policy'],
      ['/en/cookie-policy/', 'Cookie policy'],
      ['/en/sitemap/', 'Sitemap'],
    ],
  },
]

const COLS = [
  {
    title: 'Servicios',
    links: [
      ['/servicios/seo-valencia/', 'Servicio de SEO'],
      ['/servicios/seo-tecnico/', 'SEO técnico'],
      ['/servicios/seo-para-ia-geo/', 'SEO para IA (GEO)'],
      ['/servicios/seo-internacional/', 'SEO internacional'],
      ['/servicios/google-ads-valencia/', 'Google Ads'],
      ['/servicios/analitica-web-valencia/', 'Analítica web'],
      ['/servicios/seo-local-valencia/', 'SEO local'],
      ['/servicios/consultoria-ia-valencia/', 'Consultoría de IA'],
      ['/servicios/automatizacion-de-procesos/', 'Automatización de procesos'],
      ['/servicios/desarrollo-software-a-medida-valencia/', 'Software a medida'],
      ['/servicios/diseno-web-valencia/', 'Diseño web'],
      ['/servicios/odoo-valencia/', 'Odoo'],
    ],
  },
  {
    title: 'Recursos',
    links: [
      ['/precios/precio-pagina-web-valencia/', 'Precios SEO y web'],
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
      ['/politica-de-privacidad/', 'Política de privacidad'],
      ['/politica-de-cookies/', 'Política de cookies'],
      ['/mapa-del-sitio/', 'Mapa del sitio'],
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
            © {new Date().getFullYear()} {OWNER.tradeName} · {lang === 'en' ? 'Trade name of' : 'Nombre comercial de'} {OWNER.name} · CIF {OWNER.nif}
            <br />
            {OWNER.address} · <a href={OWNER.phoneHref}>{OWNER.phone}</a> · <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>
          </span>
          <span className="row" style={{ gap: 16 }}>
            <Link href={lang === 'en' ? '/en/legal-notice/' : '/aviso-legal/'}>{lang === 'en' ? 'Legal notice' : 'Aviso legal'}</Link>
            <Link href={lang === 'en' ? '/en/privacy-policy/' : '/politica-de-privacidad/'}>{lang === 'en' ? 'Privacy' : 'Privacidad'}</Link>
            <Link href={lang === 'en' ? '/en/cookie-policy/' : '/politica-de-cookies/'}>Cookies</Link>
          </span>
          <span>ES · EN</span>
        </div>
      </div>
    </footer>
  )
}
