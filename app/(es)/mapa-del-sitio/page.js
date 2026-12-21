import Link from 'next/link'
import { Breadcrumbs } from '../../components/ui'
import { hreflang } from '../../data/i18n'
import { htmlSitemap } from '../../data/sitemap-pages'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/mapa-del-sitio/', languages: hreflang('/mapa-del-sitio/') },
  title: 'Mapa del sitio',
  description: 'Todas las páginas de Digital Valencia: servicios, precios, guías, eventos y avisos legales.',
})

export default function MapaDelSitio() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Mapa del sitio']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Mapa del sitio de Digital Valencia</h1>
          <p className="muted" style={{ maxWidth: 720 }}>Todas las páginas de la web, por tema.</p>
          <div className="grid grid-2" style={{ marginTop: 32 }}>
            {htmlSitemap('es').map((c) => (
              <section key={c.title} className="card">
                <h2 className="title-md">{c.title}</h2>
                <ul>
                  {c.links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
