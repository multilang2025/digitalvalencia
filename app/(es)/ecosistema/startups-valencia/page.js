import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq } from '../../../components/ui'

export const metadata = {
  alternates: { canonical: '/ecosistema/startups-valencia/' },
  title: { absolute: 'Startups en Valencia: aceleradoras, espacios y eventos' },
  description: 'Mapa del ecosistema emprendedor de Valencia: Startup Valencia, Lanzadera, Demium, Las Naves, Marina de Empresas y los principales eventos.',
}

// Neutral one-line descriptions only. Verify each against its official site before launch (docs/08-sources-of-truth.md).
const ORGS = [
  ['Startup Valencia', 'Asociación', 'Asociación que impulsa el ecosistema emprendedor tecnológico de la Comunidad Valenciana y organiza Valencia Digital Summit.', 'https://startupvalencia.org/'],
  ['Lanzadera', 'Aceleradora', 'Aceleradora e incubadora de empresas con sede en Marina de Empresas, en la Marina de València.', 'https://lanzadera.es/'],
  ['Demium', 'Startup studio', 'Startup studio nacido en Valencia que crea empresas junto a equipos fundadores desde la idea.', 'https://www.demium.com/'],
  ['Las Naves', 'Centro de innovación', 'Centro de innovación urbana del Ayuntamiento de València.', 'https://www.lasnaves.com/'],
  ['Marina de Empresas', 'Polo emprendedor', 'Complejo de la Marina de València que reúne aceleración, formación e inversión.', 'https://marinadeempresas.es/'],
]

const FAQ = [
  ['¿Por dónde empiezo si tengo una idea?', 'Valida primero el problema con clientes reales. Después, revisa las convocatorias de aceleradoras y los programas públicos de apoyo al emprendimiento; muchos son gratuitos.'],
  ['¿Qué ayudas digitales hay para empresas nuevas?', 'Además de los programas de aceleración, el Kit Digital financia soluciones digitales para pymes y autónomos. Lo explicamos en nuestra guía.'],
  ['¿Dónde encuentro eventos para emprendedores?', 'En nuestra agenda de eventos recogemos jornadas, meetups y congresos digitales en Valencia.'],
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
          <p className="source">Descripciones pendientes de verificar con cada organización antes del lanzamiento.</p>

          <h2>Sigue aprendiendo</h2>
          <ul>
            <li><Link href="/ecosistema/ayudas-subvenciones/kit-digital/">Kit Digital: requisitos e importes</Link></li>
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
