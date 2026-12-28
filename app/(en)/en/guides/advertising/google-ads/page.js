import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from '../../../../../components/ui'
import GuideImage from '../../../../../components/GuideImage'
import Cta from '../../../../../components/Cta'
import { hreflang } from '../../../../../data/i18n'
import { pageMeta } from '../../../../../data/seo'
import PageJsonLd from '../../../../../components/PageJsonLd'
import { SideArt } from '../../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/en/guides/advertising/google-ads/', languages: hreflang('/guias/publicidad/google-ads/') },
  title: { absolute: 'Google Ads in Valencia: how it works and how to start' },
  description: 'Practical Google Ads guide (formerly Google AdWords): campaign types, local targeting, bidding and measurement for businesses in Valencia.',
})

const TYPES = [
  ['Search', 'Text ads when someone searches for what you offer. The most direct campaign to win customers with intent.'],
  ['Performance Max', 'A single campaign that spreads the budget across Search, YouTube, Display, Gmail and Maps using automation.'],
  ['Display', 'Image ads on websites and apps in the Google network. Useful for remarketing and awareness.'],
  ['Video', 'Ads on YouTube, to make a brand or a product known.'],
]

const LOCAL = [
  'Target by location (Valencia city, a radius around your premises or the towns you serve) and use "presence" instead of "interest".',
  'Add location and call assets so your ads show an address and phone number.',
  'Schedule ads for your opening hours if you depend on phone calls.',
  'Measure real conversions (forms, calls, WhatsApp) before switching on automated bidding strategies.',
]

const FAQ = [
  ['Are Google Ads and Google AdWords the same thing?', 'Yes. Google renamed AdWords to Google Ads in 2018. Old guides about AdWords describe the same platform, although many features have changed.'],
  ['How much should I invest?', 'There is no minimum. You pay per click and the cost depends on the competition for each keyword in your sector and area. Estimating it with Keyword Planner is the first step.'],
  ['What is Quality Score?', 'A score from 1 to 10 that estimates the relevance of the ad, the keyword and the landing page. The better the quality, the lower the cost per click for the same position.'],
  ['Should I run it myself or hire an agency?', 'A small account can be run with basic training. If spend grows or there are several campaigns, compare an agency fee with what you would save on wasted clicks and the extra enquiries you need to cover it.'],
]

export default function GoogleAdsEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Google Ads for businesses in Valencia: how it works and where to start'} description={'Practical Google Ads guide: campaign types, local targeting, bidding and measurement for businesses in Valencia.'} path={'/en/guides/advertising/google-ads/'} lang={'en'} image="guides/google-ads" />
      <div className="container" style={{ maxWidth: 880 }}>
        <SideArt kind="signal" />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['/en/guides/', 'Guides'], ['', 'Google Ads']]} />
        <article className="section" style={{ paddingTop: 24 }}>
          <h1>Google Ads for businesses in Valencia: how it works and where to start</h1>
          <GuideImage guide="google-ads" lang="en" />
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Google Ads (formerly Google AdWords) is Google's advertising platform: you show ads on the search engine, YouTube,
              Maps and partner sites, and you normally pay only when someone clicks. For a local business, the most profitable
              way to start is usually Search campaigns targeted at your area.
            </p>
          </AnswerBox>

          <h2>Google Ads campaign types</h2>
          <div className="grid grid-2">
            {TYPES.map(([t, d]) => (
              <div key={t} className="card">
                <p className="title-md">{t}</p>
                <p className="small muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>

          <h2>Google Ads essentials for a local business in Valencia</h2>
          <ul>
            {LOCAL.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p>
            To measure conversions properly, start with <Link href="/en/guides/web-analytics/google-tag-manager/">Google Tag Manager</Link>.
          </p>

          <h2>Google Ads for your business: frequently asked questions</h2>
          <Faq items={FAQ} />

          <div className="band" style={{ marginTop: 32 }}>
            <h2 style={{ marginTop: 0 }}>Prefer a professional to run it?</h2>
            <p>Describe your case and get a proposal for setting up your Google Ads campaigns.</p>
            <Cta href="/en/quote/">Get a quote</Cta>
          </div>

          <div style={{ marginTop: 32 }}><AuthorBox lang="en" /></div>
                  <RelatedLinks
            title='Keep reading'
            items={[['/en/services/google-ads-valencia/', 'Google Ads / SEM service', 'Campaigns tracked through to the qualified enquiry.'], ['/en/guides/web-analytics/ga4/', 'Set up Google Analytics 4', 'Key events to measure your conversions.'], ['/en/guides/web-analytics/google-tag-manager/', 'Google Tag Manager: what it is and how to set it up', 'Measure real conversions before bidding.'], ['/en/pricing/website-cost-valencia/', 'SEO and website prices', 'Monthly SEO from €300 and development from €1,500.']]}
          />
        </article>
      </div>
    </main>
  )
}
