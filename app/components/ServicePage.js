import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, Icon } from './ui'
import { SERVICES, CASES, WAY_OF_WORKING, bySlug } from '../data/services'
import Cta from './Cta'
import { ClipboardCheck } from 'lucide-react'

const SITE = 'https://digitalvalencia.com'

export function serviceMetadata(slug) {
  const s = bySlug(slug)
  return {
    alternates: { canonical: `/servicios/${s.slug}/` },
    title: { absolute: s.title },
    description: s.description,
  }
}

export default function ServicePage({ slug }) {
  const s = bySlug(slug)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.h1,
    serviceType: s.short,
    description: s.description,
    url: `${SITE}/servicios/${s.slug}/`,
    areaServed: { '@type': 'City', name: 'Valencia' },
    provider: { '@type': 'Organization', name: 'Digital Valencia', url: SITE },
  }
  const cta = `/presupuesto/?servicio=${s.ctaService}`

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container">
        <Breadcrumbs items={[['/', 'Inicio'], ['/servicios/', 'Servicios'], ['', s.short]]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>{s.h1}</h1>
          <AnswerBox>
            {s.answer.map((p) => <p key={p}>{p}</p>)}
          </AnswerBox>
          <div className="row" style={{ marginTop: 24 }}>
            <Cta href={cta} icon={ClipboardCheck}>{s.ctaLabel}</Cta>
          </div>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <h2>Qué incluye</h2>
          <p className="muted" style={{ maxWidth: 720 }}>{s.forWho}</p>
          <div className="grid grid-3">
            {s.includes.map(([t, d]) => (
              <div key={t} className="card">
                <h3>{t}</h3>
                <p className="muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Cómo trabajamos</h2>
            <ol className="timeline">
              {WAY_OF_WORKING.map(([icon, t, d]) => (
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
            <h2>Qué recibes</h2>
            <ul className="check">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className="small muted" style={{ marginTop: 16 }}>
              Dirige cada proyecto Mike Bastin, con más de dos décadas en búsqueda multilingüe y fundador de{' '}
              <a href="https://betranslated.es/">BeTranslated</a>. Más información en{' '}
              <a href="https://mikebastin.com/">mikebastin.com</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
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
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Preguntas frecuentes</h2>
            <Faq items={s.faq} />
          </div>
          <div className="stack">
            <h2>Servicios relacionados</h2>
            {s.related.map((r) => {
              const x = bySlug(r)
              return (
                <Link key={r} href={`/servicios/${r}/`} className="card card-link">
                  <p className="title-md" style={{ margin: 0 }}>{x.short}</p>
                  <p className="small muted" style={{ margin: 0 }}>{x.card}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band row between" style={{ gap: 24 }}>
            <div style={{ maxWidth: 640 }}>
              <h2>Empieza con una auditoría gratuita</h2>
              <p style={{ margin: 0 }}>Sin compromiso: 20 minutos para ver dónde están las mayores ganancias.</p>
            </div>
            <Cta href={cta} variant="outline">{s.ctaLabel}</Cta>
          </div>
        </div>
      </section>
    </main>
  )
}

export { SERVICES }
