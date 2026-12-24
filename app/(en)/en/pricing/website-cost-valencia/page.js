import Link from 'next/link'
import { Breadcrumbs, JsonLd, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from '../../../../components/ui'
import Cta from '../../../../components/Cta'
import { CardImage, LevelArt } from '../../../../components/PriceArt'
import { ClipboardCheck } from 'lucide-react'
import { PaintBrush, Translate, SlidersHorizontal, Camera, TreeStructure, UsersThree } from '@phosphor-icons/react/dist/ssr'
import { SEO_FROM, DEV_FROM, eurEn } from '../../../../data/pricing'
import { hreflang } from '../../../../data/i18n'
import { SITE, ORG_ID, pageMeta, fromOffer } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/pricing/website-cost-valencia/', languages: hreflang('/precios/precio-pagina-web-valencia/') },
  title: { absolute: 'SEO and website prices in Valencia, Spain' },
  description: 'Digital Valencia prices: monthly SEO from €300, €600 and €1,200, automation from €1,500 and custom web apps from €4,000. Websites quoted in writing.',
})

const FACTORS = [
  [PaintBrush, 'Custom design or template', 'A custom design costs more than an adapted template.'],
  [Translate, 'Number of pages and languages', 'Each language adds translation, review and international SEO (hreflang).'],
  [SlidersHorizontal, 'Features', 'Bookings, payments, private areas or ERP/CRM integrations raise the cost.'],
  [Camera, 'Content and photos', 'Copywriting, photography and video are usually quoted separately.'],
  [TreeStructure, 'SEO foundations', 'Architecture, speed and structured data from the start avoid rebuilding later.'],
  [UsersThree, 'Who builds it', 'Freelancer, studio or agency: price, timeline and support all change.'],
]

// Same order as DEV_FROM: whose service image goes on each card.
const DEV_IMAGES = ['automatizacion-de-procesos', 'desarrollo-software-a-medida-valencia', 'seo-internacional']

const FAQ = [
  ['How much does a website cost?', 'It depends on the number of pages, languages and features such as bookings or a shop. You get the scope and the price in writing after the free audit.'],
  ['Why do quotes differ so much?', 'Because they do not quote the same thing: compare pages, features, included content and after-sales support.'],
  ['Can I pay for a website with Kit Digital?', 'No longer: the Kit Digital application period ended in late October 2025. Details are in the Kit Digital guide.'],
  ['What does monthly SEO include?', 'A written plan, monthly local, technical and content SEO work, and a monthly report, with no lock-in. It starts with a free 20-minute audit.'],
]

// The three monthly SEO levels shown on the page, attached to the SEO service node.
const seoTariffs = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE}/en/services/seo-valencia/#service`,
  name: 'SEO service in Valencia',
  url: `${SITE}/en/services/seo-valencia/`,
  provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: 'Digital Valencia' },
  offers: SEO_FROM.map((from) => fromOffer(from, metadata.alternates.canonical, 'month')),
}

export default function PricingEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <JsonLd data={seoTariffs} />
      <ArticleJsonLd headline={'SEO and website prices in Valencia'} description={'Digital Valencia prices: monthly SEO from €300, €600 and €1,200, automation from €1,500 and custom web apps from €4,000. Websites quoted in writing.'} path={'/en/pricing/website-cost-valencia/'} lang={'en'} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Pricing'], ['', 'Website cost']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>SEO and website prices in Valencia</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Monthly SEO starts <strong className="num">from {eurEn(SEO_FROM[0])} a month</strong>, with levels at
              {' '}<strong className="num">{eurEn(SEO_FROM[1])}</strong> and <strong className="num">{eurEn(SEO_FROM[2])}</strong> a month
              depending on scope. Custom development starts <strong className="num">from {eurEn(DEV_FROM[0].from)}</strong>.
              A website or online shop is quoted in writing after the free audit.
            </p>
          </AnswerBox>

          <h2>Monthly SEO: from €300, €600 and €1,200 a month</h2>
          <div className="grid grid-3">
            {SEO_FROM.map((n, i) => (
              <div key={n} className="card">
                <LevelArt level={i + 1} />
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
          <h2>Custom development: from €1,500, €4,000 and €9,000</h2>
          <div className="grid grid-3">
            {DEV_FROM.map((d, i) => {
              const [title, text, href] = d.en
              return (
                <Link key={title} href={href} className="card card-link">
                  <CardImage service={DEV_IMAGES[i]} />
                  <p className="title-md">From</p>
                  <p className="num" style={{ fontSize: 32, lineHeight: '38px', fontWeight: 700, margin: '0 0 8px' }}>{eurEn(d.from)}</p>
                  <p className="small" style={{ margin: '0 0 4px', fontWeight: 700 }}>{title}</p>
                  <p className="small muted" style={{ margin: 0 }}>{text}</p>
                </Link>
              )
            })}
          </div>
          <p className="source">VAT not included. Scope and budget are given in writing before work starts.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Websites and online shops: quoted in writing</h2>
          <div className="grid grid-2">
            <Link href="/en/services/web-design-valencia/" className="card card-link">
              <CardImage service="diseno-web-valencia" sizes="(max-width: 767px) 100vw, 600px" />
              <p className="title-md">Website</p>
              <p className="small muted">A new site or redesign, fast, clear on phones and ready for Google.</p>
              <p className="small" style={{ margin: 0, fontWeight: 700 }}>Quoted in writing</p>
            </Link>
            <Link href="/en/services/online-shop-valencia/" className="card card-link">
              <CardImage service="tienda-online-valencia" sizes="(max-width: 767px) 100vw, 600px" />
              <p className="title-md">Online shop</p>
              <p className="small muted">Catalogue, payments, shipping, legal texts and sales tracking.</p>
              <p className="small" style={{ margin: 0, fontWeight: 700 }}>Quoted in writing</p>
            </Link>
          </div>
          <p className="source">For Google Ads you pay the ad budget straight to the platform; management is quoted separately.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What raises or lowers the price of a website</h2>
          <div className="grid grid-3">
            {FACTORS.map(([Glyph, t, d]) => (
              <div key={t} className="card">
                <div className="card-head">
                  <span className="icon-tile" aria-hidden="true"><Glyph size={28} weight="duotone" /></span>
                  <p className="title-md" style={{ margin: 0 }}>{t}</p>
                </div>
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
            <h2>SEO and website prices: frequently asked questions</h2>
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
