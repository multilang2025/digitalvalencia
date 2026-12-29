import Link from 'next/link'
import { hreflang } from '../../data/i18n'
import { Breadcrumbs, ItemListJsonLd, AnswerBox, Icon, RelatedLinks } from '../../components/ui'
import { upcomingEvents } from '../../data/events'
import { OWNER } from '../../data/legal'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'
import { SideArt } from '../../components/VoidArt'

export const revalidate = 86400

export const metadata = pageMeta({
  alternates: { canonical: '/eventos/', languages: hreflang('/eventos/') },
  title: { absolute: 'Eventos de tecnología y startups en Valencia: próximas citas' },
  description: 'Eventos de tecnología, startups y marketing digital en Valencia, con fecha y sede confirmadas por la organización.',
})

export default function Eventos() {
  const events = upcomingEvents()
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={events.map((e) => [e.slug || e.url, e.title])} />
      <div className="container" style={{ maxWidth: 1040 }}>
        <SideArt kind="calendar" col={1040} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Eventos']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Eventos digitales en Valencia</h1>
          <AnswerBox updated="diciembre de 2026">
            <p>
              Esta agenda reúne eventos digitales y de empresa en Valencia con la fecha comprobada en la web de la organización:
              inteligencia artificial, startups, privacidad y negocio. Confirma la hora y las plazas con la organización antes de ir.
            </p>
          </AnswerBox>
          <div className="stack" style={{ margin: '24px 0' }}>
            {events.map((e) => {
              const Card = e.slug ? Link : 'a'
              const link = e.slug ? { href: e.slug } : { href: e.url, target: '_blank', rel: 'nofollow noopener noreferrer' }
              return (
                <Card key={e.title} {...link} className="card card-link event">
                  <div className="date-block">
                    <div className="d num">{e.day}</div>
                    <div className="m">{e.month.slice(0, 3)}</div>
                  </div>
                  <div>
                    <div className="row" style={{ marginBottom: 6 }}><span className="chip">{e.topic}</span></div>
                    <h2 style={{ fontSize: 24, lineHeight: '30px', margin: '0 0 4px' }}>{e.title}</h2>
                    <p className="small muted row" style={{ margin: 0 }}><Icon name="pin" size={16} /> {e.venue} · {e.when}</p>
                  </div>
                  <span className="btn btn-outline">{e.slug ? 'Ver el evento' : 'Web oficial'}</span>
                </Card>
              )
            })}
          </div>
          <p className="muted">
            ¿Organizas un evento digital en Valencia? Escríbenos a <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a> con la fecha y la web oficial.
          </p>
          <RelatedLinks title='Más sobre el ecosistema digital de Valencia' items={[['/ecosistema/startups-valencia/', 'Ecosistema de startups de Valencia', 'Actores, espacios y eventos.'], ['/ecosistema/aceleradoras/', 'Aceleradoras de startups en Valencia', 'Cómo elegir según tu fase.'], ['/ecosistema/ayudas-subvenciones/', 'Ayudas para digitalizar tu pyme', 'Kit Digital e IVACE Digitaliza.'], ['/guias/', 'Guías de marketing digital', 'SEO local, analítica, publicidad y trámites.']]} />
        </div>
      </div>
    </main>
  )
}
