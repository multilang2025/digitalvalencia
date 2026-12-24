import Link from 'next/link'
import HeroBackdrop from '../../../components/HeroBackdrop'
import { Breadcrumbs, ItemListJsonLd } from '../../../components/ui'
import { hreflang } from '../../../data/i18n'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/guides/', languages: hreflang('/guias/') },
  title: { absolute: 'Digital marketing guides for small businesses' },
  description: 'Practical guides to local SEO, Google Analytics 4, Google Ads and public grants for companies in Valencia, Spain.',
})

const GUIDES = [
  ['/en/guides/seo/local-seo/', 'SEO', 'Local SEO: how to show up when customers search nearby'],
  ['/en/guides/seo/google-business-profile/', 'SEO', 'Google Business Profile: how to optimise your listing'],
  ['/en/guides/web/core-web-vitals/', 'Web', 'Core Web Vitals: what they are and what values to aim for'],
  ['/en/guides/web-analytics/ga4/', 'Web analytics', 'Set up Google Analytics 4: steps for your website'],
  ['/en/guides/web-analytics/google-tag-manager/', 'Web analytics', 'Google Tag Manager: what it is and how to set it up'],
  ['/en/guides/advertising/google-ads/', 'Advertising', 'Google Ads for businesses in Valencia'],
  ['/en/guides/admin/digital-certificate-valencia/', 'Admin', 'Digital certificate in Valencia: how to get one'],
  ['/en/guides/remote-work/digital-nomad-valencia/', 'Remote work', 'What is it like to be a digital nomad in Valencia?'],
  ['/en/ecosystem/grants/kit-digital/', 'Grants', 'Kit Digital: grant amounts and current status'],
  ['/en/ecosystem/grants/', 'Grants', 'Grants to digitalise your SME: current status'],
  ['/en/ecosystem/accelerators/', 'Ecosystem', 'Startup accelerators in Valencia: how to choose'],
  ['/en/ecosystem/startups-valencia/', 'Ecosystem', 'Startup ecosystem in Valencia'],
]

export default function GuidesEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={GUIDES.map(([href, , title]) => [href, title])} />
      <section className="hero">
        <HeroBackdrop />
        <div className="container">
          <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Guides']]} />
          <div className="section" style={{ paddingTop: 24 }}>
            <h1>Digital marketing guides</h1>
            <p className="muted" style={{ maxWidth: 720 }}>
              Practical guides to decide and execute better: analytics, advertising, SEO and grants, written for companies in Valencia.
            </p>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="section" style={{ paddingTop: 32 }}>
          <div className="grid grid-2">
            {GUIDES.map(([href, tag, title]) => (
              <Link key={href} href={href} className="card card-link">
                <span className="chip">{tag}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
