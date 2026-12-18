import Link from 'next/link'
import Image from 'next/image'
import { SERVICES, WEB_PRICES, PROVIDERS, EVENTS, eur } from './data/sample'
import { SampleBadge, Icon } from './components/ui'
import hero from '../public/images/hero-ciutat-de-les-arts.jpg'

export const metadata = {
  title: { absolute: 'Digital Valencia: precios, agencias y ayudas digitales' },
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="section hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Guía independiente · Valencia</p>
            <h1>Todo lo digital en Valencia, explicado y comparado</h1>
            <p className="lead">
              Precios reales, agencias verificadas, Kit Digital y eventos: lo que necesitas para decidir sin
              depender del comercial de turno.
            </p>
            <form className="search" action="/directorio/" role="search">
              <label htmlFor="q" className="sr-only">¿Qué necesitas?</label>
              <input id="q" name="q" className="input" placeholder="¿Qué necesitas? (SEO, web, ads…)" />
              <button className="btn btn-primary" type="submit">
                <Icon name="search" size={18} /> Buscar
              </button>
            </form>
          </div>
          <div className="hero-img">
            <Image
              src={hero}
              alt="Ciutat de les Arts i les Ciències de Valencia al atardecer"
              priority
              placeholder="blur"
              sizes="(max-width: 1023px) 100vw, 600px"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-alt">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Servicios y precios orientativos</h2>
            <Link href="/servicios/seo-valencia/" className="btn btn-ghost">Ver todos los servicios</Link>
          </div>
          <div className="grid grid-3">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/servicios/${s.slug}/`} className="card card-link">
                <h3>{s.name}</h3>
                <p className="muted">{s.desc}</p>
                <p className="num title-md" style={{ color: 'var(--secondary)', margin: 0 }}>
                  {eur(s.from)} – {eur(s.to)} <span className="small muted">{s.unit}</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Kit Digital banner */}
      <section className="section">
        <div className="container">
          <div className="band row between" style={{ gap: 24 }}>
            <div style={{ maxWidth: 640 }}>
              <p className="eyebrow" style={{ color: 'var(--on-primary)', opacity: 0.8 }}>Ayudas</p>
              <h2>Kit Digital en Valencia</h2>
              <p style={{ margin: 0 }}>Requisitos, importes por tamaño de empresa y cómo elegir agente digitalizador.</p>
            </div>
            <Link href="/ecosistema/ayudas-subvenciones/kit-digital/" className="btn btn-outline">
              Ver la guía del Kit Digital
            </Link>
          </div>
        </div>
      </section>

      {/* Price table preview */}
      <section className="section section-alt">
        <div className="container">
          <h2>Precios 2027: página web en Valencia</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Tipo de web</th><th className="r">Desde</th><th className="r">Típico</th><th className="r">Hasta</th></tr>
              </thead>
              <tbody>
                {WEB_PRICES.map((p) => (
                  <tr key={p.type}>
                    <td>{p.type}</td>
                    <td className="r">{eur(p.from)}</td>
                    <td className="r"><strong>{eur(p.typical)}</strong></td>
                    <td className="r">{eur(p.to)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Datos de ejemplo. Fuente prevista: estudio de precios Digital Valencia 2027.</p>
          <Link href="/precios/precio-pagina-web-valencia/" className="btn btn-outline" style={{ marginTop: 16 }}>
            Ver la guía de precios completa
          </Link>
        </div>
      </section>

      {/* Directory teaser */}
      <section className="section">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Directorio de agencias</h2>
            <Link href="/directorio/" className="btn btn-ghost">Ver el directorio</Link>
          </div>
          <div className="grid grid-3">
            {PROVIDERS.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/directorio/${p.slug}/`} className="card card-link stack">
                <div className="row">
                  <div className="logo-box">{p.initials}</div>
                  <div>
                    <p className="title-md" style={{ margin: 0 }}>{p.name}</p>
                    <span className="small muted">{p.barrio}</span>
                  </div>
                </div>
                <div className="row">{p.services.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                <div className="row between">
                  <span className="num small">{p.range}</span>
                  <SampleBadge />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Events strip */}
      <section className="section section-alt">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Próximos eventos</h2>
            <Link href="/eventos/" className="btn btn-ghost">Ver calendario</Link>
          </div>
          <div className="grid grid-3">
            {EVENTS.slice(0, 3).map((e) => (
              <div key={e.title} className="card row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', gap: 16 }}>
                <div className="date-block" style={{ minWidth: 64 }}>
                  <div className="d num">{e.day}</div>
                  <div className="m">{e.month.slice(0, 3)}</div>
                </div>
                <div>
                  <p className="title-md">{e.title}</p>
                  <p className="small muted" style={{ margin: 0 }}>{e.venue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section">
        <div className="container">
          <div className="card grid grid-2" style={{ alignItems: 'center', padding: 32 }}>
            <div>
              <h2>El boletín digital de Valencia</h2>
              <p className="muted" style={{ margin: 0 }}>Precios, ayudas y eventos del mes, en un correo. Sin spam.</p>
            </div>
            <form className="row" style={{ flexWrap: 'nowrap' }}>
              <label htmlFor="nl" className="sr-only">Correo electrónico</label>
              <input id="nl" type="email" className="input" placeholder="tu@empresa.es" disabled />
              <button className="btn btn-primary" type="button" disabled title="Próximamente">Suscribirme</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
