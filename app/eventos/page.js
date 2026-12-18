import { Breadcrumbs, AnswerBox } from '../components/ui'
import { EVENTS } from '../data/sample'
import EventList from './EventList'

export const metadata = {
  title: 'Eventos digitales en Valencia: calendario 2027',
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
          <EventList events={EVENTS} />
        </div>
      </div>
    </main>
  )
}
