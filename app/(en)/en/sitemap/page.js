import Link from 'next/link'
import { Breadcrumbs } from '../../../components/ui'
import { hreflang } from '../../../data/i18n'
import { htmlSitemap } from '../../../data/sitemap-pages'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/sitemap/', languages: hreflang('/mapa-del-sitio/') },
  title: 'Sitemap',
  description: 'Every page of Digital Valencia: services, quote, legal information and more.',
})

export default function Sitemap() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Sitemap']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Digital Valencia sitemap</h1>
          <p className="muted" style={{ maxWidth: 720 }}>Every page of the website, by topic.</p>
          <div className="grid grid-2" style={{ marginTop: 32 }}>
            {htmlSitemap('en').map((c) => (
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
