'use client'

import { useState } from 'react'
import Link from 'next/link'

const GROUPS = {
  servicio: ['SEO', 'Diseño web', 'Google Ads', 'Redes sociales'],
  barrio: ['Ruzafa', 'El Carmen', 'Benimaclet', 'Campanar'],
}

export default function ProviderFilters({ providers }) {
  const [active, setActive] = useState({ servicio: null, barrio: null })
  const toggle = (g, v) => setActive((a) => ({ ...a, [g]: a[g] === v ? null : v }))

  const list = providers.filter(
    (p) =>
      (!active.servicio || p.services.includes(active.servicio)) &&
      (!active.barrio || p.barrio === active.barrio)
  )

  return (
    <>
      <div className="stack" style={{ marginBottom: 24 }}>
        {Object.entries(GROUPS).map(([g, values]) => (
          <div key={g} className="row" role="group" aria-label={`Filtrar por ${g}`}>
            <span className="small muted" style={{ width: 70, textTransform: 'capitalize' }}>{g}</span>
            {values.map((v) => (
              <button key={v} type="button" className="chip" aria-pressed={active[g] === v} onClick={() => toggle(g, v)}>
                {v}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="small muted" aria-live="polite">{list.length} agencias de ejemplo</p>
      <div className="grid grid-3">
        {list.map((p) => (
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
              <span className="badge badge-sample">Ficha de ejemplo</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
