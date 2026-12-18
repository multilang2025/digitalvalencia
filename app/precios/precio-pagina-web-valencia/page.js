import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, AuthorBox } from '../../components/ui'
import { WEB_PRICES, eur } from '../../data/sample'

export const metadata = {
  alternates: { canonical: '/precios/precio-pagina-web-valencia/' },
  title: { absolute: '¿Cuánto cuesta una página web en Valencia en 2027?' },
  description: 'Precios de páginas web en Valencia por tipo: landing, corporativa, tienda online y a medida, más mantenimiento.',
}

const MAX = Math.max(...WEB_PRICES.map((p) => p.to))

const FACTORS = [
  ['Diseño a medida o plantilla', 'Un diseño propio puede duplicar el precio frente a una plantilla adaptada.'],
  ['Número de páginas e idiomas', 'Cada idioma añade traducción, revisión y SEO internacional (hreflang).'],
  ['Funcionalidades', 'Reservas, pagos, áreas privadas o integraciones con ERP/CRM suben el coste.'],
  ['Contenidos y fotos', 'Redacción, fotografía y vídeo suelen presupuestarse aparte.'],
  ['SEO de base', 'Arquitectura, velocidad y datos estructurados desde el inicio evitan rehacer después.'],
  ['Quién la hace', 'Freelance, estudio o agencia: cambian precio, plazos y soporte.'],
]

const MAINTENANCE = [
  { item: 'Hosting y dominio', range: '60 € – 300 €/año' },
  { item: 'Mantenimiento técnico (actualizaciones, copias)', range: '30 € – 150 €/mes' },
  { item: 'Cambios de contenido por horas', range: '35 € – 60 €/hora' },
]

const FAQ = [
  ['¿Por qué hay tanta diferencia de precio entre presupuestos?', 'Porque no se presupuesta lo mismo: compara páginas, funcionalidades, contenidos incluidos y soporte posterior.'],
  ['¿Puedo pagar la web con el Kit Digital?', 'El Kit Digital ha incluido la categoría “sitio web y presencia en internet”. Revisa requisitos y plazos vigentes en la guía del Kit Digital.'],
  ['¿Cuánto tarda en hacerse una web?', 'Una landing, 1–2 semanas; una corporativa, 4–8 semanas; una tienda online, 6–12 semanas.'],
]

export default function PrecioWeb() {
  const corp = WEB_PRICES.find((p) => p.type === 'Web corporativa')
  return (
    <main>
      <div className="container">
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Precios'], ['', 'Precio página web']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>¿Cuánto cuesta una página web en Valencia en 2027?</h1>
          <AnswerBox updated="diciembre 2026">
            <p>
              Una página web en Valencia cuesta entre <strong className="num">{eur(400)}</strong> (landing sencilla) y
              más de <strong className="num">{eur(30000)}</strong> (desarrollo a medida). Una web corporativa típica
              ronda los <strong className="num">{eur(corp.typical)}</strong>, más {MAINTENANCE[1].range} de mantenimiento.
            </p>
          </AnswerBox>

          <h2>Precio por tipo de web</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Tipo</th><th>Qué incluye</th><th className="r">Desde</th><th className="r">Típico</th><th className="r">Hasta</th></tr>
              </thead>
              <tbody>
                {WEB_PRICES.map((p) => (
                  <tr key={p.type}>
                    <td><strong>{p.type}</strong></td>
                    <td className="muted">{p.note}</td>
                    <td className="r">{eur(p.from)}</td>
                    <td className="r"><strong>{eur(p.typical)}</strong></td>
                    <td className="r">{eur(p.to)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Datos de ejemplo. Fuente prevista: estudio de precios Digital Valencia 2027.</p>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <h2>Comparativa de rangos</h2>
          <div className="card bars" role="img" aria-label="Rangos de precio por tipo de web, de 400 € a 30.000 €">
            {WEB_PRICES.map((p) => (
              <div key={p.type} className="bar-row">
                <span><strong>{p.type}</strong></span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ left: `${(p.from / MAX) * 100}%`, width: `${Math.max(((p.to - p.from) / MAX) * 100, 2)}%` }} />
                </div>
                <span className="num small muted">{eur(p.from)} – {eur(p.to)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Qué hace subir o bajar el precio</h2>
          <div className="grid grid-3">
            {FACTORS.map(([t, d]) => (
              <div key={t} className="card">
                <p className="title-md">{t}</p>
                <p className="small muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Coste de mantenimiento</h2>
            <div className="table-wrap">
              <table>
                <tbody>
                  {MAINTENANCE.map((m) => (
                    <tr key={m.item}><td>{m.item}</td><td className="r"><strong>{m.range}</strong></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="band">
            <h3>¿Quieres precios reales para tu proyecto?</h3>
            <p>Describe lo que necesitas y te enviamos hasta 3 presupuestos de agencias verificadas.</p>
            <Link href="/presupuesto/?servicio=web" className="btn btn-outline">Pide presupuesto</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Preguntas frecuentes</h2>
            <Faq items={FAQ} />
          </div>
          <AuthorBox />
        </div>
      </section>
    </main>
  )
}
