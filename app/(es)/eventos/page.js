import Link from 'next/link'
import { hreflang } from '../../data/i18n'
import { Breadcrumbs, ItemListJsonLd, AnswerBox, Icon } from '../../components/ui'
import { EVENTS } from '../../data/events'
import { OWNER } from '../../data/legal'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/eventos/', languages: hreflang('/eventos/') },
  title: { absolute: 'Eventos digitales en Valencia: próximas citas' },
  description: 'Eventos de tecnología, startups y marketing digital en Valencia con fecha confirmada por la organización.',
})

export default function Eventos() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={EVENTS.map((e) => [e.slug, e.title])} />
      <div className="container" style={{ maxWidth: 1040 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Eventos']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Eventos digitales en Valencia</h1>
          <AnswerBox updated="diciembre 2026">
            <p>
              Aquí publicamos eventos digitales de Valencia con fecha confirmada en la web oficial de la organización. Ahora
              mismo el gran evento del calendario es Valencia Digital Summit, el 20 y 21 de octubre de 2027.
            </p>
          </AnswerBox>
          <div className="stack" style={{ margin: '24px 0' }}>
            {EVENTS.map((e) => (
              <Link key={e.title} href={e.slug} className="card card-link event">
                <div className="date-block">
                  <div className="d num">{e.day}</div>
                  <div className="m">{e.month.slice(0, 3)}</div>
                </div>
                <div>
                  <div className="row" style={{ marginBottom: 6 }}><span className="chip">{e.topic}</span></div>
                  <h2 style={{ fontSize: 24, lineHeight: '30px', margin: '0 0 4px' }}>{e.title}</h2>
                  <p className="small muted row" style={{ margin: 0 }}><Icon name="pin" size={16} /> {e.venue} · hasta el {e.until}</p>
                </div>
                <span className="btn btn-outline">Ver el evento</span>
              </Link>
            ))}
          </div>
          <p className="muted">
            ¿Organizas un evento digital en Valencia? Escríbenos a <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a> con la fecha y la web oficial.
          </p>
        </div>
      </div>
    </main>
  )
}
