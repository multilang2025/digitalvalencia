import Link from 'next/link'
import { Breadcrumbs, ItemListJsonLd, AnswerBox, Icon } from '../../../components/ui'
import { upcomingEvents } from '../../../data/events'
import { OWNER } from '../../../data/legal'
import { hreflang } from '../../../data/i18n'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const revalidate = 86400

export const metadata = pageMeta({
  alternates: { canonical: '/en/events/', languages: hreflang('/eventos/') },
  title: { absolute: 'Digital events in Valencia: upcoming dates' },
  description: 'Technology, startup and digital marketing events in Valencia with dates confirmed by the organiser.',
})

export default function EventsEn() {
  const events = upcomingEvents()
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={events.map((e) => [e.slugEn || e.url, e.titleEn])} />
      <div className="container" style={{ maxWidth: 1040 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Events']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Digital events in Valencia</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Here we list digital and business events in Valencia with the date checked on the organiser's website: artificial
              intelligence, startups, privacy and business. Confirm the time and places with the organiser before you go.
            </p>
          </AnswerBox>
          <div className="stack" style={{ margin: '24px 0' }}>
            {events.map((e) => {
              const Card = e.slug ? Link : 'a'
              const link = e.slug ? { href: e.slugEn } : { href: e.url, target: '_blank', rel: 'noopener noreferrer' }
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
        </div>
      </div>
    </main>
  )
}
