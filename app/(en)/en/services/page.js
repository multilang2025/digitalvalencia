import Link from 'next/link'
import { Breadcrumbs, AnswerBox, ItemListJsonLd } from '../../../components/ui'
import { SERVICES_EN, CASES_EN } from '../../../data/services-en'
import { hreflang } from '../../../data/i18n'
import Cta from '../../../components/Cta'
import ServiceIcon from '../../../components/ServiceIcon'
import { ClipboardCheck, ArrowRight } from 'lucide-react'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/services/', languages: hreflang('/servicios/') },
  title: { absolute: 'Digital marketing in Valencia: SEO, Google Ads and analytics' },
  description:
    'Digital marketing agency in Valencia, Spain: SEO, SEO for AI, Google Ads and web analytics. Free 20-minute audit, written plan and no lock-in.',
})

// ServiceIcon is keyed by the Spanish slug.
export default function Services() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={SERVICES_EN.map((x) => [`/en/services/${x.slug}/`, x.h1])} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Services']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Digital marketing services in Valencia</h1>
          <AnswerBox>
            <p>
              Is your Valencia company not winning the customers it expects online? With SEO, SEO for AI, Google advertising and
              analytics you start with a free 20-minute audit, get the scope in writing and work month to month, with
              no lock-in.
            </p>
          </AnswerBox>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-3">
            {SERVICES_EN.map((s) => (
              <Link key={s.slug} href={`/en/services/${s.slug}/`} className="card card-link">
                <div className="card-head">
                  <ServiceIcon slug={s.es} />
                  <h3>{s.short}</h3>
                </div>
                <p className="muted">{s.card}</p>
                <span className="more">See the service <ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Real cases</h2>
          <div className="grid grid-2">
            {CASES_EN.map((c) => (
              <div key={c.name} className="card">
                <h3>{c.name}</h3>
                <p className="muted" style={{ margin: 0 }}>{c.text}</p>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 24 }}>
            <Cta href="/en/quote/" icon={ClipboardCheck}>Book the free audit</Cta>
          </div>
        </div>
      </section>
    </main>
  )
}
