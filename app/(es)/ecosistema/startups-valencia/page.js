import Link from 'next/link'
import { hreflang } from '../../../data/i18n'
import { Breadcrumbs, AnswerBox, Faq } from '../../../components/ui'

export const metadata = {
  alternates: { canonical: '/ecosistema/startups-valencia/', languages: hreflang('/ecosistema/startups-valencia/') },
  title: { absolute: 'Startups en Valencia: aceleradoras, espacios y eventos' },
  description: 'Mapa del ecosistema emprendedor de Valencia: Startup Valencia, Lanzadera, Demium, Las Naves, Marina de Empresas y los principales eventos.',
}

// One-line descriptions, checked 2026-12-20 against El Referente, Valencia Plaza, Emprendedores and the Ayuntamiento de València / Las Naves pages.
const ORGS = [
  ['Startup Valencia', 'Asociación', 'Asociación que impulsa el ecosistema emprendedor tecnológico de la Comunidad Valenciana y organiza Valencia Digital Summit.', 'https://startupvalencia.org/'],
  ['Lanzadera', 'Aceleradora', 'Aceleradora de empresas impulsada por Juan Roig, enmarcada en Marina de Empresas.', 'https://lanzadera.es/'],
  ['Demium', 'Incubadora', 'Incubadora de startups valenciana, creada en 2013.', 'https://www.demium.com/'],
  ['Las Naves', 'Centro de innovación', 'Entidad pública dependiente del Ayuntamiento de València que promueve la innovación urbana.', 'https://www.lasnaves.com/'],
  ['Marina de Empresas', 'Polo emprendedor', 'Polo emprendedor del puerto de València que reúne a Lanzadera, la escuela EDEM y la sociedad de inversión Angels.', 'https://marinadeempresas.es/'],
]

const FAQ = [
  ['¿Por dónde empiezo si tengo una idea?', 'Valida primero el problema con clientes reales. Después, revisa las convocatorias de aceleradoras y los programas públicos de apoyo al emprendimiento; muchos son gratuitos.'],
  ['¿Qué ayudas digitales hay para empresas nuevas?', 'Además de los programas de aceleración, el Kit Digital financió soluciones digitales para pymes y autónomos, pero el plazo de solicitud terminó en octubre de 2025. Lo explicamos en nuestra guía.'],
  ['¿Dónde encuentro eventos para emprendedores?', 'En nuestra agenda de eventos publicamos las citas digitales de Valencia con fecha confirmada.'],
]

export default function StartupsValencia() {
  return (
    <main>
      <div className="container" style={{ maxWidth: 960 }}>
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Ecosistema'], ['', 'Startups en Valencia']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Ecosistema de startups en Valencia: aceleradoras, espacios y eventos</h1>
          <AnswerBox updated="diciembre 2026">
            <p>
              Valencia tiene uno de los ecosistemas de startups más activos de España, con aceleradoras privadas, centros
              públicos de innovación y grandes eventos anuales. Aquí tienes un mapa de los actores principales y cómo
              acercarte a cada uno.
            </p>
          </AnswerBox>

          <h2>Actores principales</h2>
          <div className="stack">
            {ORGS.map(([name, type, desc, url]) => (
              <div key={name} className="card">
                <span className="chip" aria-pressed="false">{type}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{name}</p>
                <p className="small muted">{desc}</p>
                <a href={url} rel="noopener" target="_blank" className="small">Web oficial</a>
              </div>
            ))}
          </div>
          <p className="source">Descripciones contrastadas con prensa económica y fuentes públicas; los datos de cada programa los publica cada organización en su web.</p>

          <h2>Sigue aprendiendo</h2>
          <ul>
            <li><Link href="/ecosistema/ayudas-subvenciones/kit-digital/">Kit Digital: importes y estado actual</Link></li>
            <li><Link href="/eventos/valencia-digital-summit/">Valencia Digital Summit (VDS) 2027</Link></li>
            <li><Link href="/eventos/">Agenda de eventos digitales en Valencia</Link></li>
            <li><Link href="/servicios/seo-valencia/">SEO y visibilidad online para tu empresa</Link></li>
          </ul>

          <h2>Preguntas frecuentes</h2>
          <Faq items={FAQ} />

          <div className="card" style={{ marginTop: 32 }}>
            <p className="small muted" style={{ margin: 0 }}>
              ¿Llegaste desde un enlace antiguo? Esta página sustituye a la de la jornada «Marketing digital en realidad virtual
              y startups» que se publicó en este dominio.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
