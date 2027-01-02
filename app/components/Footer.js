'use client'

import FooterYear from './FooterYear';
import Link from 'next/link'
import useLang from './useLang'
import Logo from './Logo'
import { Phone, MessageCircle, Mail, ArrowRight } from 'lucide-react'
import { OWNER } from '../data/legal'
import { openCookieSettings } from '../lib-consent'

const COLS_EN = [
  {
    title: 'SEO',
    links: [
      ['/en/services/seo-valencia/', 'SEO service'],
      ['/en/services/local-seo-valencia/', 'Local SEO'],
      ['/en/services/technical-seo/', 'Technical SEO'],
      ['/en/services/ai-seo-geo/', 'SEO for AI (GEO)'],
      ['/en/services/international-seo/', 'International SEO'],
    ],
  },
  {
    title: 'Marketing and web',
    links: [
      ['/en/services/google-ads-valencia/', 'Google Ads'],
      ['/en/services/web-analytics-valencia/', 'Web analytics'],
      ['/en/services/web-design-valencia/', 'Web design'],
      ['/en/services/social-media-valencia/', 'Social media'],
      ['/en/services/digital-marketing-consulting-valencia/', 'Marketing consulting'],
      ['/en/services/online-advertising-valencia/', 'Online advertising'],
      ['/en/services/online-shop-valencia/', 'Online shop'],
      ['/en/services/lead-generation-valencia/', 'Lead generation'],
      ['/en/services/branding-valencia/', 'Branding'],
      ['/en/services/content-marketing-valencia/', 'Content marketing'],
      ['/en/services/email-marketing-valencia/', 'Email marketing'],
    ],
  },
  {
    title: 'Digital transformation',
    links: [
      ['/en/services/digital-transformation-valencia/', 'Transformation consulting'],
      ['/en/services/ai-consulting-valencia/', 'AI consulting'],
      ['/en/services/process-automation/', 'Process automation'],
      ['/en/services/custom-software-valencia/', 'Custom software'],
      ['/en/services/odoo-valencia/', 'Odoo'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['/en/pricing/website-cost-valencia/', 'SEO and website prices'],
      ['/en/guides/', 'Guides'],
      ['/en/events/', 'Events'],
      ['/en/about/', 'About'],
      ['/en/sitemap/', 'Sitemap'],
    ],
  },
]

const COLS = [
  {
    title: 'SEO',
    links: [
      ['/servicios/seo-valencia/', 'Servicio de SEO'],
      ['/servicios/seo-local-valencia/', 'SEO local'],
      ['/servicios/seo-tecnico/', 'SEO técnico'],
      ['/servicios/seo-para-ia-geo/', 'SEO para IA (GEO)'],
      ['/servicios/seo-internacional/', 'SEO internacional'],
    ],
  },
  {
    title: 'Marketing y web',
    links: [
      ['/servicios/consultoria-marketing-digital-valencia/', 'Consultoría de marketing'],
      ['/servicios/agencia-publicidad-valencia/', 'Publicidad online'],
      ['/servicios/google-ads-valencia/', 'Google Ads'],
      ['/servicios/analitica-web-valencia/', 'Analítica web'],
      ['/servicios/diseno-web-valencia/', 'Diseño web'],
      ['/servicios/redes-sociales-valencia/', 'Redes sociales'],
    ],
  },
  {
    title: 'Transformación digital',
    links: [
      ['/servicios/consultoria-transformacion-digital/', 'Consultoría de transformación'],
      ['/servicios/consultoria-ia-valencia/', 'Consultoría de IA'],
      ['/servicios/automatizacion-de-procesos/', 'Automatización de procesos'],
      ['/servicios/desarrollo-software-a-medida-valencia/', 'Software a medida'],
      ['/servicios/odoo-valencia/', 'Odoo'],
    ],
  },
  {
    title: 'Recursos',
    links: [
      ['/precios/precio-pagina-web-valencia/', 'Precios SEO y web'],
      ['/casos-de-exito/', 'Casos de éxito'],
      ['/blog/', 'Blog'],
      ['/guias/', 'Guías'],
      ['/eventos/', 'Eventos'],
      ['/sobre-nosotros/', 'Sobre nosotros'],
      ['/mapa-del-sitio/', 'Mapa del sitio'],
    ],
  },
]

// Public profiles, linked from every page as they were on mikebastin.com/es/.
const PROFILES = [
  ['https://www.linkedin.com/in/michaelbastin/', 'LinkedIn'],
  ['https://x.com/mikebastin', 'X'],
  ['https://www.google.com/maps?cid=2010943646948022945', 'Reseñas de Mike Bastin en Google'],
]

const T = {
  es: {
    home: '/', pitch: 'Agencia SEO en Valencia', text: 'Auditoría gratuita de 20 minutos, plan por escrito y sin permanencia.', quote: '/presupuesto/?servicio=auditoria', cta: 'Pide una auditoría gratuita',
    trade: 'Nombre comercial de', settings: 'Configurar cookies', legal: ['/aviso-legal/', 'Aviso legal'], privacy: ['/politica-de-privacidad/', 'Privacidad'], cookies: '/politica-de-cookies/', other: ['/en/', 'English', 'en'],
  },
  en: {
    home: '/en/', pitch: 'SEO agency in Valencia', text: 'Free 20-minute audit, written plan and no lock-in.', quote: '/en/quote/?service=auditoria', cta: 'Book a free audit',
    trade: 'Trade name of', settings: 'Cookie settings', legal: ['/en/legal-notice/', 'Legal notice'], privacy: ['/en/privacy-policy/', 'Privacy'], cookies: '/en/cookie-policy/', other: ['/', 'Español', 'es'],
  },
}

export default function Footer() {
  const lang = useLang() === 'en' ? 'en' : 'es'
  const cols = lang === 'en' ? COLS_EN : COLS
  const t = T[lang]
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href={t.home} className="logo" aria-label="Digital Valencia">
              <Logo size={40} />
              <span className="logo-text">Digital <span>Valencia</span></span>
            </Link>
            <p className="footer-pitch"><Link href={t.home}>{t.pitch}</Link>. {t.text}</p>
          </div>
          <div className="footer-actions">
            <Link href={t.quote} className="btn btn-accent"><span>{t.cta}</span><ArrowRight size={18} aria-hidden="true" className="btn-arrow" /></Link>
            <ul className="footer-contact">
              <li><a href={OWNER.phoneHref}><Phone size={16} aria-hidden="true" />{OWNER.phone}</a></li>
              <li><a href={OWNER.whatsappHref} rel="noopener"><MessageCircle size={16} aria-hidden="true" />WhatsApp</a></li>
              {lang === 'es' && PROFILES.map(([href, label]) => <li key={href}><a href={href} rel="me noopener noreferrer" target="_blank">{label}</a></li>)}
              <li><a href={`mailto:${OWNER.email}`}><Mail size={16} aria-hidden="true" />{OWNER.email}</a></li>
            </ul>
          </div>
        </div>
        <nav className="footer-cols" aria-label={lang === 'en' ? 'Footer' : 'Pie de página'}>
          {cols.map((c) => (
            <div key={c.title}>
              <p className="footer-title">{c.title}</p>
              <ul>
                {c.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="footer-bottom row between">
          <span>
            © <FooterYear /> {OWNER.tradeName} · {t.trade} {OWNER.name} · CIF {OWNER.nif}
            <br />
            {lang === 'en' ? OWNER.addressEn : OWNER.address} · {lang === 'en' ? OWNER.hoursEn : OWNER.hours}
          </span>
          <span className="row footer-legal">
            <Link href={t.legal[0]}>{t.legal[1]}</Link>
            <Link href={t.privacy[0]}>{t.privacy[1]}</Link>
            <Link href={t.cookies}>Cookies</Link>
            <button type="button" className="footer-cookie-btn" onClick={openCookieSettings}>{t.settings}</button>
            <Link href={t.other[0]} hrefLang={t.other[2]}>{t.other[1]}</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
