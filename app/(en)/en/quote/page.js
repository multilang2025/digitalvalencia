import { Suspense } from 'react'
import { Breadcrumbs } from '../../../components/ui'
import { hreflang } from '../../../data/i18n'
import QuoteForm from '../../../(es)/presupuesto/QuoteForm'
import { pageMeta } from '../../../data/seo'
import { SEO_FROM, DEV_FROM, eurEn } from '../../../data/pricing'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/quote/', languages: hreflang('/presupuesto/') },
  title: 'Quote for SEO, a website or ads in Valencia',
  description: 'Request a quote for SEO, web design, advertising or automation in Valencia in three steps, or start with a free 20-minute audit.',
})

export default function Quote() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 880 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Get a quote']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Get a quote or a free audit</h1>
          <p className="lead">Three steps, two minutes. You get a tailored proposal in writing for SEO, web design, advertising, analytics or automation. SEO from €300 a month, with no lock-in.</p>
          <Suspense fallback={null}>
            <QuoteForm lang="en" />
          </Suspense>
          <h2 style={{ marginTop: 48 }}>What you get when you request a quote</h2>
          <ul>
            <li>A written proposal with the scope, what it includes and what it leaves out.</li>
            <li>A price based on your project: SEO starts from {eurEn(SEO_FROM[0])} a month and automating a process from {eurEn(DEV_FROM[0].from)}, both excluding VAT.</li>
            <li>No lock-in on monthly services.</li>
          </ul>
          <h2 style={{ marginTop: 32 }}>What the free 20-minute audit is</h2>
          <p>The free audit is a 20-minute review of your website and your visibility on Google. It helps you decide what to do first, with no obligation to buy.</p>
        </div>
      </div>
    </main>
  )
}
