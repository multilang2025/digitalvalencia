import Link from 'next/link'
import { hreflang } from '../../../data/i18n'
import { Breadcrumbs, JsonLd, AnswerBox, Faq } from '../../../components/ui'
import { SITE, cardUrl, pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'
import { SideArt } from '../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/eventos/valencia-digital-summit/', languages: hreflang('/eventos/valencia-digital-summit/') },
  title: { absolute: 'Valencia Digital Summit 2027: fechas, sede y entradas' },
  description: 'VDS 2027 se celebra el 20 y 21 de octubre de 2027 en la Ciudad de las Artes y las Ciencias de Valencia. Qué es, para quién es, temáticas y entradas.',
})

// Facts checked 2026-12-18 on vds.tech (official site). Re-check dates and figures each quarter.
const FACTS = [
  ['Fechas', '20 y 21 de octubre de 2027'],
  ['Sede', 'Ciudad de las Artes y las Ciencias, Valencia'],
  ['Organiza', 'Startup Valencia'],
  ['Edición', '10.º aniversario (se celebra desde 2018)'],
  ['Idioma', 'Inglés (evento internacional)'],
  ['Web oficial', 'vds.tech'],
]

const TRACKS = [
  'IA, deep tech y tecnologías de frontera',
  'Clima, transición energética y economía azul',
  'Defensa, aeroespacial y doble uso',
  'Talento y futuro del trabajo',
  'Salud, bienestar y longevidad',
  'Movilidad, logística y puertos',
  'Fintech, pagos y activos digitales',
  'Capital, M&A corporativo y salidas',
  'Marca, crecimiento y go-to-market',
  'Sportstech, entretenimiento y medios',
]

const FAQ = [
  ['¿Cuándo es VDS 2027?', 'El 20 y 21 de octubre de 2027, según la web oficial del evento.'],
  ['¿Dónde se celebra?', 'En la Ciudad de las Artes y las Ciencias de Valencia.'],
  ['¿Quién organiza VDS?', 'Startup Valencia, la asociación que impulsa el ecosistema emprendedor tecnológico de la Comunitat Valenciana.'],
  ['¿Cómo se compran las entradas?', 'En vds.tech. Hay pases distintos para asistentes, perfiles de negocio e inversores; los precios y condiciones los publica la organización.'],
  ['¿Merece la pena para una pyme o una agencia de marketing?', 'Sobre todo si buscas contactos con startups, corporaciones o inversores, o clientes tecnológicos. Para formación práctica de marketing digital suelen ser más útiles las jornadas pequeñas; las que tengan fecha confirmada las publicamos en la agenda de eventos.'],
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
    name: 'Ciudad de las Artes y las Ciencias',
    address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressCountry: 'ES' },
  },
  organizer: { '@type': 'Organization', name: 'Startup Valencia', url: 'https://startupvalencia.org/' },
  url: 'https://vds.tech/',
}

export default function VDS() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <JsonLd data={jsonLd} />
      <div className="container" style={{ maxWidth: 960 }}>
        <SideArt kind="calendar" col={960} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['/eventos/', 'Eventos'], ['', 'Valencia Digital Summit']]} />
        <article className="section" style={{ paddingTop: 24 }}>
          <h1>Valencia Digital Summit (VDS) 2027: fechas, sede y cómo asistir</h1>
          <AnswerBox updated="diciembre de 2026">
            <p>
              Valencia Digital Summit (VDS) es el <a href="https://vds.tech/organizer/" rel="nofollow noopener" target="_blank">evento tecnológico internacional que organiza Startup Valencia</a>: reúne startups,
              corporaciones e inversores de Europa, Latinoamérica y Estados Unidos. La edición de 2027, la del 10.º
              aniversario, será el 20 y 21 de octubre en la Ciudad de las Artes y las Ciencias.
            </p>
          </AnswerBox>

          <h2>VDS 2027: fechas, sede y datos clave</h2>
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
            Fuente: <a href="https://vds.tech/" rel="nofollow noopener" target="_blank">vds.tech</a>, web oficial (consultada el 18/12/2026).
          </p>

          <h2>Para quién es Valencia Digital Summit</h2>
          <div className="grid grid-3">
            <div className="card"><p className="title-md">Startups</p><p className="small muted" style={{ margin: 0 }}>Visibilidad, clientes corporativos y acceso a inversión.</p></div>
            <div className="card"><p className="title-md">Corporaciones</p><p className="small muted" style={{ margin: 0 }}>Innovación abierta y búsqueda de proveedores y socios tecnológicos.</p></div>
            <div className="card"><p className="title-md">Inversores</p><p className="small muted" style={{ margin: 0 }}>Flujo de proyectos del ecosistema valenciano e internacional.</p></div>
          </div>
          <p>
            Según la organización, la edición de 2027 prevé más de 12.000 asistentes de más de 120 países y más de 800 inversores,
            que gestionan más de 300.000 millones de euros.
          </p>

          <h2>Temáticas de Valencia Digital Summit 2027</h2>
          <ul>
            {TRACKS.map((t) => <li key={t}>{t}</li>)}
          </ul>

          <h2>Cómo sacar partido a Valencia Digital Summit</h2>
          <ul>
            <li>Pide las reuniones antes del evento: VDS organiza encuentros entre startups, empresas e inversores.</li>
            <li>Lleva una propuesta de una frase y un caso concreto; hay muchas conversaciones y poco tiempo.</li>
            <li>Prepara tu web y tu perfil de LinkedIn en inglés: el público es internacional.</li>
          </ul>

          <h2>Valencia Digital Summit: preguntas frecuentes</h2>
          <Faq items={FAQ} />

          <h2>Más del ecosistema</h2>
          <ul>
            <li><Link href="/ecosistema/startups-valencia/">Ecosistema de startups en Valencia</Link></li>
            <li><Link href="/eventos/">Agenda de eventos digitales en Valencia</Link></li>
            <li><Link href="/ecosistema/ayudas-subvenciones/kit-digital/">Kit Digital: importes y estado actual</Link></li>
          </ul>
        </article>
      </div>
    </main>
  )
}
