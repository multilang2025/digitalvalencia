import { Suspense } from 'react'
import { Breadcrumbs } from '../../../components/ui'
import { hreflang } from '../../../data/i18n'
import QuoteForm from '../../../(es)/presupuesto/QuoteForm'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/quote/', languages: hreflang('/presupuesto/') },
  title: 'Get a quote or a free audit',
  description: 'Tell us about your digital project in Valencia in three steps: type of service, rough budget and timing.',
})

export default function Quote() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 880 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Get a quote']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Get a quote</h1>
          <p className="lead">Three steps, two minutes. You get a tailored proposal.</p>
          <Suspense fallback={null}>
            <QuoteForm lang="en" />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
