import Link from 'next/link'
import { hreflang } from '../../../data/i18n'
import Cta from '../../../components/Cta'
import { ClipboardCheck } from 'lucide-react'
import { Breadcrumbs, AnswerBox, Faq, ArticleJsonLd, RelatedLinks } from '../../../components/ui'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'
import { SideArt } from '../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/ecosistema/aceleradoras/', languages: hreflang('/ecosistema/aceleradoras/') },
  title: { absolute: 'Aceleradoras de startups en Valencia: cómo elegir' },
  description: 'Lanzadera, Mission (antes Demium), València Innovation Capital y programas sectoriales: qué ofrece cada aceleradora de Valencia y cómo elegir.',
})

// Checked 2026-12-20 against each organisation's own site and the VIC 2025 programming document. Programme dates and amounts change by call: every row points to the source.
const ORGS = [
  ['Lanzadera', 'Aceleradora de empresas', 'Forma parte de Marina de Empresas junto a EDEM y Angels. Su web presenta un programa de aceleración y un programa de innovación abierta, y organiza jornadas de puertas abiertas (Open Day) con inscripción online.', 'https://lanzadera.es/'],
  ['Mission (antes Demium)', 'Capital riesgo en fases iniciales', 'Nació en 2013 como la incubadora valenciana Demium. En enero de 2026 pasó a llamarse Mission y su web se presenta como inversor de capital riesgo en fases presemilla y semilla, así que conviene confirmar allí cómo trabaja con startups nuevas.', 'https://www.demium.com/'],
  ['València Innovation Capital', 'Ecosistema público de innovación', 'Agrupa los programas de apoyo del Ayuntamiento de València, con Las Naves y La Harinera como espacios. Publica cada año su programación de aceleración, formación y ayudas.', 'https://valenciainnovationcapital.com/'],
]

// From the VIC 2025 programming document. Dates, grants and eligibility change with each call: confirm on the official page before applying.
const VIC = [
  ['Programa de aceleración para startups SEED', 'Startups en fase inicial', 'Coworking en La Harinera, talleres, mentoring, eventos de networking y acceso a inversores. El documento de 2025 recoge 25.000 € por startup durante 12 meses.'],
  ['AGRO·LAB', 'Innovación agroalimentaria', 'Cuatro meses, centrado en la prevención del desperdicio de alimentos, con 10.000 € en premios y financiación.'],
  ['FU-Tourism', 'Pymes y startups de turismo', 'Seis meses para soluciones turísticas sostenibles y digitales, con 20.000 € y hasta 30.000 € adicionales en 2025.'],
  ['Programa de aceleración de videojuegos', 'Desarrolladores de videojuegos', 'Convocatoria de 2025 abierta a desarrolladores y también a personas desempleadas con una idea nueva.'],
  ['Programa de aceleración en IA', 'Emprendimiento innovador, preferentemente en IA', 'Convocatoria de 2024 y 2025 para empresas nuevas o en fase inicial.'],
  ['SKYLAB y ciberseguridad', 'Startups tecnológicas y de ciberseguridad', 'SKYLAB: de tres a cinco meses, de Cámara Valencia con el apoyo de Startup Valencia y CEEI, con formación, networking y financiación. Ciberseguridad: hasta seis meses, con 10.000 € en premios.'],
]

const FAQ = [
  ['¿Qué aceleradora me conviene si estoy en fase de idea?', 'Empieza por los programas públicos de València Innovation Capital: algunos aceptan a quien aún tiene solo la idea y ofrecen mentoring y coworking. Cuando ya hay producto y primeros clientes, compara con Lanzadera.'],
  ['¿Cuesta dinero entrar en una aceleradora?', 'Depende de cada programa y de cada convocatoria. Los programas públicos de València Innovation Capital que recoge su documento de 2025 no indican una cuota de entrada; confirma las condiciones en la convocatoria vigente.'],
  ['¿Dónde veo si hay una convocatoria abierta?', 'En la web de cada organización. Las fechas de 2024 y 2025 de esta página son históricas y cambian cada año.'],
  ['¿Qué hago para que me encuentren los clientes mientras me acelero?', 'Cuida el SEO local y el perfil de empresa desde el primer día. La guía de SEO local explica cómo.'],
]

export default function Aceleradoras() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Aceleradoras de startups en Valencia: cómo elegir la tuya'} description={'Qué ofrecen Lanzadera, Mission (antes Demium) y València Innovation Capital, con los programas sectoriales de 2025, y cómo elegir según tu fase.'} path={'/ecosistema/aceleradoras/'} lang={'es'} />
      <div className="container" style={{ maxWidth: 960 }}>
        <SideArt kind="orbit" col={960} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['/ecosistema/startups-valencia/', 'Ecosistema'], ['', 'Aceleradoras']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Aceleradoras de startups en Valencia: cómo elegir la tuya</h1>
          <AnswerBox updated="diciembre de 2026">
            <p>
              Si tu startup está en Valencia, tienes tres puertas de entrada: <a href="https://lanzadera.es/" rel="nofollow noopener" target="_blank">Lanzadera</a> si ya tienes producto,
              {' '}<a href="https://valenciainnovationcapital.com/" rel="nofollow noopener" target="_blank">València Innovation Capital</a> si buscas programas públicos por fase o por sector, y
              {' '}<a href="https://www.demium.com/" rel="nofollow noopener" target="_blank">Mission (antes Demium)</a> si te interesa un inversor en fases tempranas. Elige según tu fase y
              tu sector, y lee la convocatoria vigente antes de presentar tu candidatura: fechas e importes cambian cada año.
            </p>
          </AnswerBox>

          <h2>Aceleradoras y apoyo a startups en Valencia: tres organizaciones clave</h2>
          <div className="stack">
            {ORGS.map(([name, type, desc, url]) => (
              <div key={name} className="card">
                <span className="chip">{type}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{name}</p>
                <p className="small muted">{desc}</p>
                <a href={url} rel="nofollow noopener" target="_blank" className="small">Web oficial</a>
              </div>
            ))}
          </div>

          <h2>Programas por sector y por fase en la programación de 2025</h2>
          <p>
            València Innovation Capital publicó en 2025 una{' '}
            <a href="https://valenciainnovationcapital.com/wp-content/uploads/2025/07/VIC-Programming-25_EN_Optimizado.pdf" rel="nofollow noopener" target="_blank">programación con varios programas de aceleración</a>.
            Usa esta tabla para ver qué tipo de apoyo existe y busca la edición actual en su web.
          </p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Programa</th><th>Para quién</th><th>Qué incluía en 2025</th></tr></thead>
              <tbody>
                {VIC.map(([n, who, what]) => (
                  <tr key={n}><td><strong>{n}</strong></td><td>{who}</td><td className="small">{what}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Fuente: programación de València Innovation Capital 2025. Importes y plazos son los de esa edición.</p>

          <h2>Cómo elegir aceleradora según la fase de tu startup</h2>
          <div className="stack">
            <div className="card"><p className="title-md">Solo tienes la idea</p><p className="small muted">Prioriza los programas públicos de València Innovation Capital: ofrecen mentoring, coworking y contacto con el ecosistema para validar antes de invertir.</p></div>
            <div className="card"><p className="title-md">Ya tienes producto y primeros clientes</p><p className="small muted">Compara el programa de aceleración de Lanzadera con los programas sectoriales si tu negocio es de turismo, agroalimentación, videojuegos, IA o ciberseguridad.</p></div>
            <div className="card"><p className="title-md">Buscas inversión</p><p className="small muted">Mira primero qué inversores acompañan a cada programa y qué fase de ronda cubren, y confirma en la web de Mission (antes Demium) cómo selecciona hoy a las startups.</p></div>
          </div>

          <h2>Mientras te aceleras, que te encuentren tus clientes</h2>
          <div className="card stack">
            <p style={{ margin: 0 }}>
              Una aceleradora te da método y contactos, y tus clientes siguen buscándote en Google. Con el <Link href="/guias/seo/seo-local/">SEO local</Link> y un perfil de empresa bien trabajado apareces cuando te buscan cerca, y el
              {' '}<Link href="/precios/precio-pagina-web-valencia/">SEO mensual empieza desde 300 €</Link>.
            </p>
            <Cta href="/presupuesto/?servicio=auditoria" icon={ClipboardCheck}>Auditoría gratuita</Cta>
          </div>

          <h2>Aceleradoras en Valencia: preguntas frecuentes</h2>
          <Faq items={FAQ} />
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Sigue leyendo' items={[['/ecosistema/startups-valencia/', 'Ecosistema de startups de Valencia', 'Actores, espacios y eventos.'], ['/ecosistema/ayudas-subvenciones/', 'Ayudas para digitalizar tu pyme', 'Estado actual de Kit Digital e IVACE Digitaliza.'], ['/eventos/valencia-digital-summit/', 'Valencia Digital Summit 2027', '20 y 21 de octubre de 2027.'], ['/guias/seo/seo-local/', 'SEO local', 'Cómo aparecer cuando te buscan cerca.']]} />
        </div>
      </section>
    </main>
  )
}
