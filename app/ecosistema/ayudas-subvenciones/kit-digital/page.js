import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, Icon, SampleBadge } from '../../../components/ui'
import { PROVIDERS } from '../../../data/sample'
import EligibilityChecker from './EligibilityChecker'

export const metadata = {
  alternates: { canonical: '/ecosistema/ayudas-subvenciones/kit-digital/' },
  title: { absolute: 'Kit Digital en Valencia: requisitos e importes' },
  description: 'Qué es el Kit Digital, cuánto da según el tamaño de tu empresa, requisitos y agentes digitalizadores en Valencia.',
}

// To verify against Red.es / acelerapyme.gob.es before launch (docs/08-sources-of-truth.md).
const AMOUNTS = [
  { seg: 'Segmento III', size: '0 a menos de 3 empleados', amount: '2.000 €' },
  { seg: 'Segmento II', size: '3 a menos de 10 empleados', amount: '6.000 €' },
  { seg: 'Segmento I', size: '10 a menos de 50 empleados', amount: '12.000 €' },
  { seg: 'Segmento IV', size: '50 a menos de 100 empleados', amount: '25.000 €' },
  { seg: 'Segmento V', size: '100 a menos de 250 empleados', amount: '29.000 €' },
]

const STEPS = [
  ['user', 'Regístrate en Acelera pyme', 'Crea tu cuenta y completa el test de diagnóstico digital.'],
  ['doc', 'Solicita el bono digital', 'Presenta la solicitud en la sede electrónica de Red.es con certificado digital.'],
  ['search', 'Elige agente digitalizador', 'Escoge un agente adherido y las soluciones que encajan con tu negocio.'],
  ['send', 'Firma el acuerdo', 'El agente presenta el acuerdo de prestación y Red.es lo valida.'],
  ['check', 'Implanta y justifica', 'El agente implanta la solución y justifica la ayuda; tú no adelantas el importe subvencionado.'],
]

const FAQ = [
  ['¿El Kit Digital sigue abierto?', 'Las convocatorias y plazos cambian: consulta la convocatoria vigente en acelerapyme.gob.es antes de solicitarlo. Actualizaremos esta guía en cada cambio.'],
  ['¿Tengo que adelantar el dinero?', 'No el importe subvencionado: el bono se aplica directamente. Sí pagas el IVA de la factura.'],
  ['¿Puedo elegir cualquier agencia?', 'Solo agentes digitalizadores adheridos al programa. En el directorio marcamos cuáles lo son.'],
  ['¿Qué soluciones cubre?', 'Entre otras: sitio web, comercio electrónico, redes sociales, gestión de clientes, factura electrónica y ciberseguridad.'],
]

export default function KitDigital() {
  return (
    <main>
      <div className="container">
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Ecosistema'], ['', 'Ayudas'], ['', 'Kit Digital']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Kit Digital en Valencia: requisitos, importes y agentes digitalizadores</h1>
          <AnswerBox updated="diciembre 2026">
            <p>
              El Kit Digital es una ayuda pública que da a pymes y autónomos un bono de entre 2.000 € y 29.000 €,
              según el número de empleados, para contratar soluciones digitales con un agente digitalizador
              adherido. Comprueba abajo si puedes pedirlo y cuánto te correspondería.
            </p>
          </AnswerBox>
          <EligibilityChecker />
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <h2>Importes por tamaño de empresa</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Segmento</th><th>Tamaño</th><th className="r">Bono digital</th></tr></thead>
              <tbody>
                {AMOUNTS.map((a) => (
                  <tr key={a.seg}><td><strong>{a.seg}</strong></td><td>{a.size}</td><td className="r"><strong>{a.amount}</strong></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Fuente: Red.es (importes de convocatorias anteriores; pendiente de verificar con la convocatoria vigente).</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Cómo se pide, paso a paso</h2>
            <ol className="timeline">
              {STEPS.map(([icon, t, d]) => (
                <li key={t}>
                  <span className="ico"><Icon name={icon} /></span>
                  <div>
                    <p className="title-md">{t}</p>
                    <p className="small muted" style={{ margin: 0 }}>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>Agentes digitalizadores en Valencia</h2>
            <div className="stack">
              {PROVIDERS.filter((p) => p.verified).slice(0, 4).map((p) => (
                <Link key={p.slug} href={`/directorio/${p.slug}/`} className="card card-link row" style={{ flexWrap: 'nowrap' }}>
                  <div className="logo-box">{p.initials}</div>
                  <div style={{ flex: 1 }}>
                    <p className="title-md" style={{ margin: 0 }}>{p.name}</p>
                    <span className="small muted">{p.services.join(' · ')}</span>
                  </div>
                  <SampleBadge />
                </Link>
              ))}
              <Link href="/directorio/" className="btn btn-outline">Ver todos en el directorio</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2>Preguntas frecuentes</h2>
          <Faq items={FAQ} />
        </div>
      </section>
    </main>
  )
}
