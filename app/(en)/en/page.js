import Link from 'next/link'
import Image from 'next/image'
import { SERVICES_EN, WAY_OF_WORKING_EN } from '../../data/services-en'
import { hreflang } from '../../data/i18n'
import HeroBackdrop from '../../components/HeroBackdrop'
import HeroArt from '../../components/HeroArt'
import Cta from '../../components/Cta'
import PainPoints from '../../components/PainPoints'
import { PAIN_EN } from '../../data/pain-points-en'
import { SEO_FROM, eurEn } from '../../data/pricing'
import ServiceGroups from '../../components/ServiceGroups'
import { Icon, Faq } from '../../components/ui'
import { ClipboardCheck, Wallet, Store, Wrench, MousePointerClick } from 'lucide-react'
import { HERO } from '../../data/images'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  title: { absolute: 'SEO agency in Valencia, Spain: free audit, SEO from €300' },
  description:
    'SEO agency in Valencia, Spain: free 20-minute audit, written plan, local, technical and AI SEO, monthly report and no lock-in. From €300 a month.',
  alternates: { canonical: '/en/', languages: hreflang('/') },
})

const PROOF = [
  ['20 min', 'free audit'],
  ['€300', 'starting price for monthly SEO'],
  ['No', 'lock-in, month to month'],
  ['1 report', 'every month, in writing'],
]

const LENSES = [
  [Wallet, 'The balance sheet', 'What it costs, what it returns and how it is measured in enquiries and sales.'],
  [Store, 'The local business', 'How customers find you in your neighbourhood and on Google Maps.'],
  [Wrench, 'The site under the hood', 'Speed, indexing and structured data that hold up.'],
  [MousePointerClick, 'The customer\'s screen', 'Whether people understand the page and take the step to contact you.'],
]

const FAQ = [
  ['What is Digital Valencia?', 'Digital Valencia is an SEO and digital marketing agency based in Valencia, Spain. It works with freelancers and small businesses on SEO, SEO for AI, Google Ads, web analytics, web design and automation. Every project is led by Mike Bastin, with more than 20 years in search, and Digital Valencia is a trade name of BeTranslated SL.'],
  ['How much does an SEO agency in Valencia cost?', 'Monthly SEO starts from €300 a month, with levels at €600 and €1,200 a month depending on scope. It starts with a free 20-minute audit.'],
  ['What does the monthly SEO service include?', 'A written plan, local, technical and content SEO, and a monthly report with rankings, the AI answers that cite you and the enquiries received.'],
  ['Does monthly SEO have a lock-in contract?', 'No lock-in: either side can end the service with fair notice.'],
  ['Does the service include SEO for ChatGPT and other AI?', 'Yes. Your pages are prepared so that ChatGPT, Perplexity and Google AI Overviews name you, without losing your search positions.'],
]

export default function HomeEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <section className="section hero">
        <HeroBackdrop />
        <div className="container hero-grid">
          <div>
            <p className="status-line"><span className="status-dot" aria-hidden="true" />Free audit, no commitment</p>
            <p className="eyebrow">SEO and digital marketing · Valencia, Spain</p>
            <h1>SEO agency in Valencia</h1>
            <p className="lead">
              Is your website not bringing the customers you expect from Google and AI answers? With an SEO agency in Valencia you start
              with a free 20-minute audit, work with a written plan and get a monthly report, with no lock-in, from €300 a month
              (<Link href="/en/services/seo-valencia/">see the SEO service</Link>). Multilingual work in Spanish, English, French and Dutch.
            </p>
            <div className="row">
              <Cta href="/en/quote/" icon={ClipboardCheck}>Book a free audit</Cta>
              <Cta href="/en/services/" variant="outline" arrow>See services</Cta>
            </div>
          </div>
          <div className="hero-img">
            <Image
              {...HERO}
              alt="City of Arts and Sciences in Valencia at sunset"
              preload
              fetchPriority="high"
              sizes="(max-width: 1023px) 100vw, 600px"
            />
            <HeroArt label="Animated chart of rankings and visits growing" />
          </div>
        </div>
      </section>

      <section className="section proof-section" aria-label="How we work, in numbers">
        <div className="container">
          <dl className="proof">
            {PROOF.map(([n, l]) => (
              <div key={l} className="proof-item"><dt className="num">{n}</dt><dd>{l}</dd></div>
            ))}
          </dl>
          <p className="geo mono" aria-hidden="true">39.47°N 0.38°W · VALÈNCIA</p>
        </div>
      </section>

      <PainPoints data={PAIN_EN.home} />

      <section className="section section-alt">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>SEO and digital marketing services in Valencia</h2>
            <Cta href="/en/services/" variant="ghost">All digital marketing services</Cta>
          </div>
          <ServiceGroups services={SERVICES_EN} lang="en" level={3} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">The approach</p>
          <h2>Four ways of looking at your site, <em className="accent-em">one plan</em></h2>
          <div className="grid lenses">
            {LENSES.map(([Icon, t, d]) => (
              <div key={t} className="card lens">
                <div className="card-head"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /><h3>{t}</h3></div>
                <p className="muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Guides to help you decide</h2>
            <Cta href="/en/guides/" variant="ghost">See all guides</Cta>
          </div>
          <div className="grid grid-2">
            <Link href="/en/guides/web-analytics/google-tag-manager/" className="card card-link"><p className="title-md" style={{ margin: 0 }}>Google Tag Manager</p><p className="small muted" style={{ margin: '4px 0 0' }}>What it is and how to set it up.</p></Link>
            <Link href="/en/guides/advertising/google-ads/" className="card card-link"><p className="title-md" style={{ margin: 0 }}>Google Ads for your business</p><p className="small muted" style={{ margin: '4px 0 0' }}>Campaign types and where to start.</p></Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>SEO prices: from {eurEn(SEO_FROM[0])} a month</h2>
          <div className="grid grid-3">
            {SEO_FROM.map((n) => (
              <div key={n} className="card">
                <p className="title-md">From</p>
                <p className="num" style={{ fontSize: 32, lineHeight: '38px', fontWeight: 700, margin: '0 0 8px' }}>{eurEn(n)}<span className="small muted"> /month</span></p>
                <p className="small muted" style={{ margin: 0 }}>Written plan, monthly report and no lock-in.</p>
              </div>
            ))}
          </div>
          <Link href="/en/pricing/website-cost-valencia/" className="btn btn-outline" style={{ marginTop: 24 }}>
            See prices
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How your SEO project works, step by step</h2>
          <ol className="timeline" style={{ maxWidth: 720 }}>
            {WAY_OF_WORKING_EN.map(([icon, t, d]) => (
              <li key={t}>
                <span className="ico"><Icon name={icon} /></span>
                <div>
                  <p className="title-md">{t}</p>
                  <p className="small muted" style={{ margin: 0 }}>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band row between" style={{ gap: 24 }}>
            <div style={{ maxWidth: 640 }}>
              <h2>Start with a free audit</h2>
              <p style={{ margin: 0 }}>No commitment: 20 minutes to see where the biggest gains are. Projects are led by Mike Bastin, founder of BeTranslated.</p>
            </div>
            <Cta href="/en/quote/" variant="outline">Book the free audit</Cta>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2>SEO agency in Valencia: frequently asked questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
    </main>
  )
}
