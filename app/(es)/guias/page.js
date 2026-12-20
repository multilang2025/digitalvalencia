import Link from 'next/link'
import { hreflang } from '../../data/i18n'
import { Breadcrumbs } from '../../components/ui'

export const metadata = {
  alternates: { canonical: '/guias/', languages: hreflang('/guias/') },
  title: 'Guías de marketing digital',
  description: 'Guías prácticas de analítica web, publicidad online y SEO para empresas de Valencia.',
}

const GUIDES = [
  ['/guias/analitica-web/google-tag-manager/', 'Analítica web', 'Google Tag Manager: qué es y cómo configurarlo'],
  ['/guias/publicidad/google-ads/', 'Publicidad', 'Google Ads para negocios de Valencia'],
  ['/ecosistema/startups-valencia/', 'Ecosistema', 'El ecosistema de startups de Valencia'],
  ['/ecosistema/ayudas-subvenciones/kit-digital/', 'Ayudas', 'Kit Digital: requisitos e importes'],
]

export default function Guias() {
  return (
    <main>
      <div className="container">
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Guías']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Guías de marketing digital</h1>
          <p className="muted" style={{ maxWidth: 720 }}>
            Guías prácticas para decidir y ejecutar mejor: analítica, publicidad, SEO y ayudas, pensadas para empresas de Valencia.
          </p>
          <div className="grid grid-2" style={{ marginTop: 32 }}>
            {GUIDES.map(([href, tag, title]) => (
              <Link key={href} href={href} className="card card-link">
                <span className="chip" aria-pressed="false">{tag}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
