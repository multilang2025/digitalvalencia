import Link from 'next/link'
import { Breadcrumbs, AnswerBox } from '../components/ui'
import { SERVICES, CASES } from '../data/services'

export const metadata = {
  alternates: { canonical: '/servicios/' },
  title: { absolute: 'Marketing digital en Valencia: SEO, Google Ads y analítica' },
  description:
    'Agencia de marketing digital en Valencia: SEO, SEO para IA, Google Ads y analítica web. Auditoría gratuita de 20 minutos, plan por escrito y sin permanencia.',
}

export default function Servicios() {
  return (
    <main>
      <div className="container">
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Servicios']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Servicios de marketing digital en Valencia</h1>
          <AnswerBox>
            <p>
              Ayudamos a las empresas de Valencia a conseguir clientes online con SEO, SEO para IA, publicidad en
              Google y analítica. Empezamos con una auditoría gratuita de 20 minutos, definimos el alcance por escrito y
              trabajamos mes a mes, sin permanencia.
            </p>
          </AnswerBox>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-3">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/servicios/${s.slug}/`} className="card card-link">
                <h3>{s.short}</h3>
                <p className="muted">{s.card}</p>
                <span className="small">Ver el servicio →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Dónde lo hemos aplicado</h2>
          <div className="grid grid-2">
            {CASES.map((c) => (
              <div key={c.name} className="card">
                <h3>{c.name}</h3>
                <p className="muted" style={{ margin: 0 }}>{c.text}</p>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 24 }}>
            <Link href="/presupuesto/" className="btn btn-accent">Pedir la auditoría gratuita</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
