import Link from 'next/link'
import { Breadcrumbs, AnswerBox } from '../../components/ui'
import { EVENTS } from '../../data/sample'
import EventList from './EventList'

export const metadata = {
  alternates: { canonical: '/eventos/' },
  title: { absolute: 'Eventos digitales en Valencia: calendario 2027' },
  description: 'Calendario de eventos, meetups y jornadas de marketing digital, SEO, IA y startups en Valencia.',
}

export default function Eventos() {
  return (
    <main>
      <div className="container" style={{ maxWidth: 1040 }}>
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Eventos']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Eventos digitales en Valencia</h1>
          <AnswerBox updated="diciembre 2026">
            <p>
              Meetups, talleres y jornadas de marketing digital, SEO, IA y startups en Valencia. Filtra por mes y
              tema y añádelos a tu calendario. ¿Organizas uno? Escríbenos y lo publicamos gratis.
            </p>
          </AnswerBox>
          <Link href="/eventos/valencia-digital-summit/" className="card card-link" style={{ margin: '24px 0' }}>
            <span className="chip" aria-pressed="false">Destacado · 20 y 21 oct 2027</span>
            <p className="title-md" style={{ marginTop: 12 }}>Valencia Digital Summit (VDS) 2027</p>
            <p className="small muted" style={{ margin: 0 }}>El gran evento tecnológico internacional de Valencia, en la Ciudad de las Artes y las Ciencias.</p>
          </Link>
          <EventList events={EVENTS} />
        </div>
      </div>
    </main>
  )
}
