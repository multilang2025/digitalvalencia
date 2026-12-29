import Link from 'next/link'
import { Breadcrumbs, JsonLd, AnswerBox, Faq } from '../../../../components/ui'
import { hreflang } from '../../../../data/i18n'
import { SITE, cardUrl, pageMeta } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'
import { SideArt } from '../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/en/events/valencia-digital-summit/', languages: hreflang('/eventos/valencia-digital-summit/') },
  title: { absolute: 'Valencia Digital Summit 2027: dates, venue and tickets' },
  description: 'VDS 2027 takes place on 20 and 21 October 2027 at the City of Arts and Sciences in Valencia. What it is, who it is for, themes and tickets.',
})

// Facts checked 2026-12-18 on vds.tech (official site). Re-check dates and figures each quarter.
const FACTS = [
  ['Dates', '20 and 21 October 2027'],
  ['Venue', 'City of Arts and Sciences, Valencia'],
  ['Organiser', 'Startup Valencia'],
  ['Edition', '10th anniversary (held since 2018)'],
  ['Language', 'English (international event)'],
  ['Official website', 'vds.tech'],
]

const TRACKS = [
  'AI, deep tech and frontier technologies',
  'Climate, energy transition and blue economy',
  'Defence, aerospace and dual use',
  'Talent and the future of work',
  'Health, wellbeing and longevity',
  'Mobility, logistics and ports',
  'Fintech, payments and digital assets',
  'Capital, corporate M&A and exits',
  'Brand, growth and go-to-market',
  'Sportstech, entertainment and media',
]

const FAQ = [
  ['When is VDS 2027?', 'On 20 and 21 October 2027, according to the event\'s official website.'],
  ['Where is it held?', 'At the City of Arts and Sciences in Valencia.'],
  ['Who organises VDS?', 'Startup Valencia, the association that drives the tech entrepreneurial ecosystem of the Valencian Community.'],
  ['How do I buy tickets?', 'On vds.tech. There are different passes for attendees, business profiles and investors; prices and conditions are published by the organiser.'],
  ['Is it worth it for an SME or a marketing agency?', 'Mostly if you want contacts with startups, corporates or investors, or technology clients. For hands-on digital marketing training, small workshops are usually more useful; those with a confirmed date are listed in the events calendar.'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  '@id': `${SITE}${metadata.alternates.canonical}#event`,
  mainEntityOfPage: { '@id': `${SITE}${metadata.alternates.canonical}#webpage` },
  description: metadata.description,
  image: cardUrl(metadata.alternates.canonical),
  inLanguage: 'en',
  name: 'Valencia Digital Summit (VDS) 2027',
  startDate: '2027-10-20',
  endDate: '2027-10-21',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: 'City of Arts and Sciences',
    address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressCountry: 'ES' },
  },
  organizer: { '@type': 'Organization', name: 'Startup Valencia', url: 'https://startupvalencia.org/' },
  url: 'https://vds.tech/',
}

export default function VDSEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <JsonLd data={jsonLd} />
      <div className="container" style={{ maxWidth: 960 }}>
        <SideArt kind="calendar" col={960} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['/en/events/', 'Events'], ['', 'Valencia Digital Summit']]} />
        <article className="section" style={{ paddingTop: 24 }}>
          <h1>Valencia Digital Summit (VDS) 2027: dates, venue and how to attend</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Valencia Digital Summit (VDS) is the <a href="https://vds.tech/organizer/" rel="nofollow noopener" target="_blank">international tech event organised by Startup Valencia</a>: it brings together startups,
              corporates and investors from Europe, Latin America and the United States. The 2027 edition, the 10th
              anniversary, will be on 20 and 21 October at the City of Arts and Sciences.
            </p>
          </AnswerBox>

          <h2>VDS 2027: dates, venue and key facts</h2>
          <div className="table-wrap">
            <table>
              <tbody>
                {FACTS.map(([k, v]) => (
                  <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">
            Source: <a href="https://vds.tech/" rel="nofollow noopener" target="_blank">vds.tech</a>, official website (checked on 18 Dec 2026).
          </p>

          <h2>Who Valencia Digital Summit is for</h2>
          <div className="grid grid-3">
            <div className="card"><p className="title-md">Startups</p><p className="small muted" style={{ margin: 0 }}>Visibility, corporate clients and access to investment.</p></div>
            <div className="card"><p className="title-md">Corporates</p><p className="small muted" style={{ margin: 0 }}>Open innovation and a search for technology suppliers and partners.</p></div>
            <div className="card"><p className="title-md">Investors</p><p className="small muted" style={{ margin: 0 }}>Deal flow from the Valencian and international ecosystem.</p></div>
          </div>
          <p>
            According to the organiser, the 2027 edition expects more than 12,000 attendees from over 120 countries and more than 800 investors
            managing over 300 billion euros.
          </p>

          <h2>Themes for 2027</h2>
          <ul>
            {TRACKS.map((t) => <li key={t}>{t}</li>)}
          </ul>

          <h2>How to get the most out of it</h2>
          <ul>
            <li>Book meetings before the event: VDS organises meetings between startups, companies and investors.</li>
            <li>Bring a one-sentence proposal and a concrete case; there are many conversations and little time.</li>
            <li>Have your website and LinkedIn profile ready in English: the audience is international.</li>
          </ul>

          <h2>Valencia Digital Summit: frequently asked questions</h2>
          <Faq items={FAQ} />

          <h2>More from the ecosystem</h2>
          <ul>
            <li><Link href="/en/ecosystem/startups-valencia/">Startup ecosystem in Valencia</Link></li>
            <li><Link href="/en/events/">Digital events in Valencia</Link></li>
            <li><Link href="/en/ecosystem/grants/kit-digital/">Kit Digital: amounts and current status</Link></li>
          </ul>
        </article>
      </div>
    </main>
  )
}
