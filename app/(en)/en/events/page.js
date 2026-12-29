import Link from 'next/link'
import { Breadcrumbs, ItemListJsonLd, AnswerBox, Icon, RelatedLinks } from '../../../components/ui'
import { upcomingEvents } from '../../../data/events'
import { OWNER } from '../../../data/legal'
import { hreflang } from '../../../data/i18n'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'
import { SideArt } from '../../../components/VoidArt'

export const revalidate = 86400

export const metadata = pageMeta({
  alternates: { canonical: '/en/events/', languages: hreflang('/eventos/') },
  title: { absolute: 'Tech and startup events in Valencia: upcoming dates' },
  description: 'Technology, startup and digital marketing events in Valencia, Spain, with dates and venues confirmed by the organiser.',
})

export default function EventsEn() {
  const events = upcomingEvents()
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={events.map((e) => [e.slugEn || e.url, e.titleEn])} />
      <div className="container" style={{ maxWidth: 1040 }}>
        <SideArt kind="calendar" col={1040} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Events']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Digital events in Valencia</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              This page lists digital and business events in Valencia with the date checked on the organiser's website: artificial
              intelligence, startups, privacy and business. Confirm the time and availability with the organiser before you go.
            </p>
          </AnswerBox>
          <div className="stack" style={{ margin: '24px 0' }}>
            {events.map((e) => {
              const Card = e.slug ? Link : 'a'
              const link = e.slug ? { href: e.slugEn } : { href: e.url, target: '_blank', rel: 'nofollow noopener noreferrer' }
              return (
                <Card key={e.title} {...link} className="card card-link event">
                  <div className="date-block">
                    <div className="d num">{e.day}</div>
                    <div className="m">{e.monthEn.slice(0, 3)}</div>
                  </div>
                  <div>
                    <div className="row" style={{ marginBottom: 6 }}><span className="chip">{e.topicEn}</span></div>
                    <h2 style={{ fontSize: 24, lineHeight: '30px', margin: '0 0 4px' }}>{e.titleEn}</h2>
                    <p className="small muted row" style={{ margin: 0 }}><Icon name="pin" size={16} /> {e.venueEn} · {e.whenEn}</p>
                  </div>
                  <span className="btn btn-outline">{e.slug ? 'See the event' : 'Organiser’s site'}</span>
                </Card>
              )
            })}
          </div>
          <p className="muted">
            Do you run a digital event in Valencia? Write to <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a> with the date and the official website.
          </p>
          <RelatedLinks title='More on the digital ecosystem in Valencia' items={[['/en/ecosystem/startups-valencia/', 'Startup ecosystem in Valencia', 'Players, spaces and events.'], ['/en/ecosystem/accelerators/', 'Startup accelerators in Valencia', 'How to choose by stage.'], ['/en/guides/remote-work/digital-nomad-valencia/', 'Digital nomad in Valencia', 'Time zones, holidays, internet and paperwork.'], ['/en/ecosystem/grants/', 'Grants to digitalise your SME', 'Kit Digital and IVACE Digitaliza.']]} />
        </div>
      </div>
    </main>
  )
}
