import Link from 'next/link'
import Image from 'next/image'
import { SERVICES_EN, WAY_OF_WORKING_EN } from '../../data/services-en'
import { hreflang } from '../../data/i18n'
import HeroBackdrop from '../../components/HeroBackdrop'
import HeroArt from '../../components/HeroArt'
import Cta from '../../components/Cta'
import { SEO_FROM, eurEn } from '../../data/pricing'
import ServiceIcon from '../../components/ServiceIcon'
import { Icon } from '../../components/ui'
import { ClipboardCheck } from 'lucide-react'
import hero from '../../../public/images/hero-ciutat-de-les-arts.jpg'

export const metadata = {
  title: { absolute: 'Digital Valencia: digital marketing and SEO agency in Valencia, Spain' },
  description:
    'Digital marketing agency in Valencia, Spain. SEO, SEO for AI, Google Ads and web analytics for companies, with a free audit, a written plan and no lock-in.',
  alternates: { canonical: '/en/', languages: hreflang('/') },
  openGraph: { locale: 'en_GB' },
}

export default function HomeEn() {
  return (
    <main>
      <section className="section hero">
        <HeroBackdrop />
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Digital marketing agency · Valencia, Spain</p>
            <h1>Digital transformation and SEO for companies in Valencia</h1>
            <p className="lead">
              We help you win more customers online: SEO, advertising and analytics, with a clear plan and results you
              can measure. Multilingual work in Spanish, English, French and Dutch.
            </p>
            <div className="row">
              <Cta href="/en/quote/" icon={ClipboardCheck}>Book a free audit</Cta>
              <Cta href="/en/services/" variant="outline" arrow>See services</Cta>
            </div>
          </div>
          <div className="hero-img">
            <Image
              src={hero}
              alt="City of Arts and Sciences in Valencia at sunset"
              priority
              placeholder="blur"
              sizes="(max-width: 1023px) 100vw, 600px"
            />
            <HeroArt label="Animated chart of rankings and visits growing" />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Our services</h2>
            <Cta href="/en/services/" variant="ghost">All services</Cta>
          </div>
          <div className="grid grid-3">
            {SERVICES_EN.map((s) => (
              <Link key={s.slug} href={`/en/services/${s.slug}/`} className="card card-link">
                <div className="card-head">
                  <ServiceIcon slug={s.es} />
                  <h3>{s.short}</h3>
                </div>
                <p className="muted" style={{ margin: 0 }}>{s.card}</p>
              </Link>
            ))}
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
            See SEO and website prices
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How we work</h2>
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
    </main>
  )
}
