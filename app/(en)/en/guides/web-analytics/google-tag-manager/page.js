import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from '../../../../../components/ui'
import GuideImage from '../../../../../components/GuideImage'
import { hreflang } from '../../../../../data/i18n'
import { pageMeta } from '../../../../../data/seo'
import PageJsonLd from '../../../../../components/PageJsonLd'
import { SideArt } from '../../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/en/guides/web-analytics/google-tag-manager/', languages: hreflang('/guias/analitica-web/google-tag-manager/') },
  title: { absolute: 'Google Tag Manager: what it is and how to set it up' },
  description: 'What Google Tag Manager is, whether it is free, where to find your container ID and how to set it up step by step with GA4 and consent mode.',
})

const PARTS = [
  ['Container', 'The code snippet you install once on the website. Everything else is managed from the GTM dashboard without touching the code.'],
  ['Tags', 'What runs: the Google tag (GA4), Google Ads conversions, the Meta pixel or any measurement script.'],
  ['Triggers', 'When each tag runs: on page load, on a click, on a form submission or when an event reaches the dataLayer.'],
  ['Variables', 'The data tags and triggers use: the URL, the text of a button, the amount of a purchase or a measurement ID.'],
]

const STEPS = [
  'Create an account and a web container at tagmanager.google.com.',
  'Install the two container snippets on every page (in the <head> and right after <body>).',
  'Set up consent mode before any measurement tag: in the European Economic Area it is required to use Google audiences and conversions.',
  'Add the Google tag with your GA4 ID and fire it on all pages.',
  'Create the key events (submitted forms, clicks on phone or WhatsApp, purchases) with their triggers.',
  'Check everything in Preview mode (Tag Assistant) before publishing the version.',
]

const FAQ = [
  ['Is Google Tag Manager free?', 'Yes, the standard version is free. What can cost money is the work of setting it up and maintaining it, or the hosting if you add server-side tagging.'],
  ['Where do I find my Google Tag Manager container ID?', 'In the top bar of your workspace, next to the container name. It starts with GTM- and is the same ID that appears in the code snippet installed on your website.'],
  ['What is the difference between the Google tag and Google Tag Manager?', 'The Google tag is a single piece of code that sends data to products such as GA4 and Google Ads. Tag Manager is the tool that manages that tag and any others from one dashboard.'],
  ['Does GTM replace Google Analytics?', 'No. Tag Manager is the tool that installs and manages tags; Google Analytics 4 collects and analyses the data. The two are normally used together.'],
  ['Does it slow the website down?', 'The container itself is light. What can slow a site down is piling up many third-party tags: review and remove the ones you no longer use.'],
  ['What is the dataLayer?', 'A JavaScript object where the website leaves structured data (for example, an order amount) so GTM can read it reliably without depending on the page design.'],
  ['Do I need server-side tagging?', 'Not to start with. Server-side tagging improves data control and accuracy but adds cost and maintenance; it makes sense once measurement is critical for the business.'],
]

export default function GoogleTagManagerEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Google Tag Manager: what it is, what it is for and how to set it up'} description={'Practical Google Tag Manager guide: container, tags, triggers, variables, dataLayer, GA4 and consent mode.'} path={'/en/guides/web-analytics/google-tag-manager/'} lang={'en'} image="guides/google-tag-manager" />
      <div className="container" style={{ maxWidth: 880 }}>
        <SideArt kind="signal" />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['/en/guides/', 'Guides'], ['', 'Google Tag Manager']]} />
        <article className="section" style={{ paddingTop: 24 }}>
          <h1>Google Tag Manager: what it is, what it is for and how to set it up</h1>
          <GuideImage guide="google-tag-manager" lang="en" />
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Google Tag Manager (GTM) is a free Google tool to install and manage a website's measurement and advertising tags
              from one dashboard, without editing the code each time. You install a container once and from then on you add
              tags, triggers and variables.
            </p>
          </AnswerBox>

          <h2>The four pieces of Google Tag Manager</h2>
          <div className="grid grid-2">
            {PARTS.map(([t, d]) => (
              <div key={t} className="card">
                <p className="title-md">{t}</p>
                <p className="small muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>

          <h2>How to set up Google Tag Manager, step by step</h2>
          <ol>
            {STEPS.map((s) => <li key={s}>{s}</li>)}
          </ol>

          <p>
            Prefer to have it done for you? The <Link href="/en/services/web-analytics-valencia/">Google Tag Manager setup service</Link> covers
            the container, GA4, Google Ads conversions and consent mode.
          </p>

          <h2>Common mistakes with Google Tag Manager</h2>
          <ul>
            <li>Installing GA4 twice (in the code and in GTM) and doubling the visits.</li>
            <li>Publishing without testing in Preview.</li>
            <li>Firing tags before the user gives consent.</li>
            <li>Measuring clicks instead of real form submissions.</li>
          </ul>

          <h2>Google Tag Manager: frequently asked questions</h2>
          <Faq items={FAQ} />

          <div style={{ marginTop: 32 }}><AuthorBox lang="en" /></div>
                  <RelatedLinks
            title='Keep reading'
            items={[['/en/services/web-analytics-valencia/', 'Web analytics service', 'GA4, Tag Manager and conversions measured through to your CRM.'], ['/en/guides/web-analytics/ga4/', 'Set up Google Analytics 4', 'Account, property, data stream and key events.'], ['/en/guides/advertising/google-ads/', 'Google Ads for businesses in Valencia', 'How to start with search campaigns.'], ['/en/pricing/website-cost-valencia/', 'SEO and website prices', 'Monthly SEO from €300 and development from €1,500.']]}
          />
        </article>
      </div>
    </main>
  )
}
