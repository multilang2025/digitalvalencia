'use client'

import { useState } from 'react'
import Link from 'next/link'

const SERVICES = ['SEO', 'Diseño web', 'Google Ads', 'Redes sociales', 'Tienda online', 'Branding', 'Analítica']
const BARRIOS = ['Ruzafa', 'El Carmen', 'Benimaclet', 'Campanar', 'Patraix', 'Cabanyal']

function Filters({ sel, setSel, verifiedOnly, setVerifiedOnly }) {
  const toggle = (key, v) =>
    setSel((s) => ({ ...s, [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v] }))
  return (
    <>
      <fieldset>
        <legend>Servicio</legend>
        {SERVICES.map((s) => (
          <label key={s}>
            <input type="checkbox" checked={sel.services.includes(s)} onChange={() => toggle('services', s)} /> {s}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Barrio</legend>
        {BARRIOS.map((b) => (
          <label key={b}>
            <input type="checkbox" checked={sel.barrios.includes(b)} onChange={() => toggle('barrios', b)} /> {b}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Estado</legend>
        <label>
          <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} /> Solo verificadas
        </label>
      </fieldset>
    </>
  )
}

export default function DirectoryList({ providers }) {
  const [sel, setSel] = useState({ services: [], barrios: [] })
  const [verifiedOnly, setVerifiedOnly] = useState(false)

  const list = providers.filter(
    (p) =>
      (!sel.services.length || p.services.some((s) => sel.services.includes(s))) &&
      (!sel.barrios.length || sel.barrios.includes(p.barrio)) &&
      (!verifiedOnly || p.verified)
  )
  const props = { sel, setSel, verifiedOnly, setVerifiedOnly }

  return (
    <div className="dir-layout">
      <aside className="filters">
        {/* Desktop: sidebar. Mobile: collapsible panel (acts as the bottom sheet). */}
        <details className="card" open>
          <summary className="title-md" style={{ cursor: 'pointer', minHeight: 44, display: 'flex', alignItems: 'center' }}>
            Filtros
          </summary>
          <div style={{ marginTop: 16 }}>
            <Filters {...props} />
          </div>
        </details>
      </aside>
      <div>
        <p className="small muted" aria-live="polite" style={{ marginTop: 0 }}>
          {list.length} resultados (fichas de ejemplo)
        </p>
        <div className="grid grid-2">
          {list.map((p) => (
            <Link key={p.slug} href={`/directorio/${p.slug}/`} className="card card-link stack">
              <div className="row" style={{ flexWrap: 'nowrap' }}>
                <div className="logo-box">{p.initials}</div>
                <div style={{ flex: 1 }}>
                  <p className="title-md" style={{ margin: 0 }}>{p.name}</p>
                  <span className="small muted">{p.barrio}, Valencia</span>
                </div>
                {p.verified && <span className="badge badge-verified">Verificado</span>}
              </div>
              <div className="row">{p.services.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              <div className="row between">
                <span className="num small"><strong>{p.range}</strong></span>
                <span className="badge badge-sample">Ficha de ejemplo</span>
              </div>
            </Link>
          ))}
          {!list.length && <p className="muted">No hay agencias con esos filtros.</p>}
        </div>
      </div>
    </div>
  )
}
