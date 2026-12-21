import Link from 'next/link'
import { Breadcrumbs, JsonLd, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from '../../../../components/ui'
import Cta from '../../../../components/Cta'
import { ClipboardCheck } from 'lucide-react'
import { SEO_FROM, WEB_MARKET, SOURCES, eurEn } from '../../../../data/pricing'
import { hreflang } from '../../../../data/i18n'
import { SITE, ORG_ID, pageMeta, seoOffer } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/pricing/website-cost-valencia/', languages: hreflang('/precios/precio-pagina-web-valencia/') },
  title: { absolute: 'SEO and website prices in Valencia, Spain' },
  description: 'Monthly SEO from €300, €600 and €1,200 a month, and what a website costs in Spain by type: landing page, corporate site, online shop and bespoke.',
})

const FACTORS = [
  ['Custom design or template', 'A custom design costs more than an adapted template.'],
  ['Number of pages and languages', 'Each language adds translation, review and international SEO (hreflang).'],
  ['Features', 'Bookings, payments, private areas or ERP/CRM integrations raise the cost.'],
  ['Content and photos', 'Copywriting, photography and video are usually quoted separately.'],
  ['SEO foundations', 'Architecture, speed and structured data from the start avoid rebuilding later.'],
  ['Who builds it', 'Freelancer, studio or agency: price, timeline and support all change.'],
]

const FAQ = [
  ['Why do quotes differ so much?', 'Because they do not quote the same thing: compare pages, features, included content and after-sales support.'],
  ['Can I pay for a website with Kit Digital?', 'No longer: the Kit Digital application period ended in late October 2025. Details are in the Kit Digital guide.'],
  ['What does monthly SEO include?', 'A written plan, monthly local, technical and content SEO work, and a monthly report, with no lock-in. We start with a free 20-minute audit.'],
]

const range = (m) => (m.to ? `${eurEn(m.from)} - ${eurEn(m.to)}` : `from ${eurEn(m.from)}`)

// The three monthly SEO levels shown on the page, attached to the SEO service node.
const seoTariffs = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE}/en/services/seo-valencia/#service`,
  name: 'SEO service in Valencia',
  url: `${SITE}/en/services/seo-valencia/`,
  provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: 'Digital Valencia' },
  offers: SEO_FROM.map((from) => seoOffer(from, metadata.alternates.canonical)),
}

export default function PricingEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <JsonLd data={seoTariffs} />
      <ArticleJsonLd headline={'SEO and website prices in Valencia'} description={'Monthly SEO from €300, €600 and €1,200 a month, and market ranges for a website in Spain.'} path={'/en/pricing/website-cost-valencia/'} lang={'en'} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Pricing'], ['', 'Website cost']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>SEO and website prices in Valencia</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Monthly SEO starts <strong className="num">from {eurEn(SEO_FROM[0])} a month</strong>, with levels at
              {' '}<strong className="num">{eurEn(SEO_FROM[1])}</strong> and <strong className="num">{eurEn(SEO_FROM[2])}</strong> a month
              depending on scope. A website in Spain costs, by type, from about {eurEn(300)} (landing page) to more than {eurEn(3000)} (bespoke project).
            </p>
          </AnswerBox>

          <h2>Monthly SEO: from €300, €600 and €1,200 a month</h2>
          <div className="grid grid-3">
            {SEO_FROM.map((n) => (
              <div key={n} className="card">
                <p className="title-md">From</p>
                <p className="num" style={{ fontSize: 32, lineHeight: '38px', fontWeight: 700, margin: '0 0 8px' }}>{eurEn(n)}<span className="small muted"> /month</span></p>
                <p className="small muted" style={{ margin: 0 }}>Written plan, monthly report and no lock-in.</p>
              </div>
            ))}
          </div>
          <p className="source">The level is set in the free 20-minute audit, based on the scope of your project. <Link href="/en/services/seo-valencia/">See the SEO service</Link>.</p>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <h2>What a website costs in Spain: market ranges</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Type of website</th><th className="r">Market range</th><th>Source</th></tr>
              </thead>
              <tbody>
                {WEB_MARKET.map((m) => (
                  <tr key={m.en}>
                    <td><strong>{m.en}</strong></td>
                    <td className="r num">{range(m)}</td>
                    <td className="small"><a href={SOURCES[m.src].url} rel="noopener" target="_blank">{SOURCES[m.src].en}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Ranges published by third parties for the Spanish market. They are a reference, not a Digital Valencia tariff. For a price for your project, ask for a quote.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What raises or lowers the price</h2>
          <div className="grid grid-3">
            {FACTORS.map(([t, d]) => (
              <div key={t} className="card">
                <p className="title-md">{t}</p>
                <p className="small muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="band">
            <h3>Want a price for your project?</h3>
            <p>Describe what you need and get a tailored quote.</p>
            <Cta href="/en/quote/" icon={ClipboardCheck}>Get a quote</Cta>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Frequently asked questions</h2>
            <Faq items={FAQ} />
          </div>
          <AuthorBox lang="en" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Related services and grants' items={[['/en/services/seo-valencia/', 'SEO service in Valencia', 'Written plan, monthly report and no lock-in.'], ['/en/services/technical-seo/', 'Technical SEO', 'Crawling, indexing and speed fixes.'], ['/en/services/google-ads-valencia/', 'Google Ads / SEM', 'Campaigns tracked through to the qualified enquiry.'], ['/en/ecosystem/grants/kit-digital/', 'Kit Digital: grant amounts and status', 'What the programme was and how it ended.']]} />
        </div>
      </section>
    </main>
  )
}
