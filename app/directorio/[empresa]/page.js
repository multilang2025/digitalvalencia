import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs, Icon } from '../../components/ui'
import { PROVIDERS } from '../../data/sample'

export function generateStaticParams() {
  return PROVIDERS.map((p) => ({ empresa: p.slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }) {
  const { empresa } = await params
  const p = PROVIDERS.find((x) => x.slug === empresa)
  return {
    title: p ? `${p.name}: agencia en ${p.barrio}, Valencia` : 'Agencia',
    alternates: { canonical: `/directorio/${empresa}/` },
  }
}

export default async function Empresa({ params }) {
  const { empresa } = await params
  const p = PROVIDERS.find((x) => x.slug === empresa)
  if (!p) notFound()

  return (
    <main>
      <div className="container">
        <Breadcrumbs items={[['/', 'Inicio'], ['/directorio/', 'Directorio'], ['', p.name]]} />

        <div className="section" style={{ paddingTop: 24 }}>
          <div className="card row" style={{ gap: 24, padding: 32 }}>
            <div className="logo-box" style={{ width: 96, height: 96, fontSize: 36 }}>{p.initials}</div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <div className="row" style={{ marginBottom: 8 }}>
                {p.verified && <span className="badge badge-verified">Verificado</span>}
                <span className="badge badge-sample">Ficha de ejemplo</span>
                {/* Real own-company listings get: <span className="badge badge-own">Propiedad de Digital Valencia</span> */}
              </div>
              <h1 style={{ marginBottom: 8 }}>{p.name}</h1>
              <p className="muted row" style={{ margin: 0 }}><Icon name="pin" size={18} /> {p.barrio}, Valencia</p>
            </div>
            <Link href={`/presupuesto/?agencia=${p.slug}`} className="btn btn-primary">Pedir presupuesto</Link>
          </div>
        </div>

        <div className="grid grid-3" style={{ alignItems: 'start' }}>
          <div className="card">
            <p className="title-md">Servicios</p>
            <div className="row">{p.services.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </div>
          <div className="card">
            <p className="title-md">Precios</p>
            <p className="num" style={{ fontSize: 20, margin: 0 }}><strong>{p.range}</strong></p>
            <p className="small muted" style={{ margin: '8px 0 0' }}>Rango declarado por la agencia.</p>
          </div>
          <div className="card">
            <p className="title-md">Equipo</p>
            <p className="small muted" style={{ margin: 0 }}>Tamaño del equipo y perfiles, según los datos que aporte la agencia.</p>
          </div>
        </div>

        <section className="section">
          <h2>Portfolio</h2>
          <div className="grid grid-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card" style={{ aspectRatio: '4 / 3', display: 'grid', placeItems: 'center', background: 'var(--surface-high)' }}>
                <span className="small muted">Proyecto {i} (imagen pendiente)</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-2" style={{ alignItems: 'stretch' }}>
          <div className="card">
            <h2>Ubicación</h2>
            <div style={{ aspectRatio: '16 / 9', borderRadius: 'var(--r-md)', background: 'var(--blue-soft)', display: 'grid', placeItems: 'center', color: 'var(--on-blue-soft)' }}>
              <span className="row"><Icon name="pin" /> Mapa del barrio {p.barrio}</span>
            </div>
          </div>
          <div className="band">
            <h2>Contacta con {p.name}</h2>
            <p>Te ponemos en contacto y te pedimos opinión cuando termine el proyecto.</p>
            <Link href={`/presupuesto/?agencia=${p.slug}`} className="btn btn-outline">Pedir presupuesto</Link>
          </div>
        </section>
      </div>
    </main>
  )
}
