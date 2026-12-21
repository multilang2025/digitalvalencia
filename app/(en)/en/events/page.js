import Link from 'next/link'
import { Breadcrumbs, ItemListJsonLd, AnswerBox, Icon } from '../../../components/ui'
import { EVENTS } from '../../../data/events'
import { OWNER } from '../../../data/legal'
import { hreflang } from '../../../data/i18n'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/events/', languages: hreflang('/eventos/') },
  title: { absolute: 'Digital events in Valencia: upcoming dates' },
  description: 'Technology, startup and digital marketing events in Valencia with dates confirmed by the organiser.',
})

export default function EventsEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={EVENTS.map((e) => [e.slugEn, e.titleEn])} />
      <div className="container" style={{ maxWidth: 1040 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Events']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Digital events in Valencia</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Here we list digital events in Valencia whose date is confirmed on the organiser's official website. Right now the
              big event on the calendar is Valencia Digital Summit, on 20 and 21 October 2027.
            </p>
          </AnswerBox>
          <div className="stack" style={{ margin: '24px 0' }}>
            {EVENTS.map((e) => (
              <Link key={e.title} href={e.slugEn} className="card card-link event">
                <div className="date-block">
                  <div className="d num">{e.day}</div>
                  <div className="m">{e.monthEn.slice(0, 3)}</div>
                </div>
                <div>
                  <div className="row" style={{ marginBottom: 6 }}><span className="chip">{e.topicEn}</span></div>
                  <h2 style={{ fontSize: 24, lineHeight: '30px', margin: '0 0 4px' }}>{e.titleEn}</h2>
                  <p className="small muted row" style={{ margin: 0 }}><Icon name="pin" size={16} /> {e.venueEn} · until {e.untilEn}</p>
                </div>
                <span className="btn btn-outline">See the event</span>
              </Link>
            ))}
          </div>
          <p className="muted">
            Do you run a digital event in Valencia? Write to <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a> with the date and the official website.
          </p>
        </div>
      </div>
    </main>
  )
}
