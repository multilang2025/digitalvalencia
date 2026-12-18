import Link from 'next/link'

export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Migas de pan">
      <ol>
        {items.map(([href, label], i) => (
          <li key={label}>
            {i < items.length - 1 ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function AnswerBox({ children, updated }) {
  return (
    <div className="answer">
      {children}
      {updated && <p className="small muted" style={{ marginTop: 12 }}>Actualizado: {updated}</p>}
    </div>
  )
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <div>{a}</div>
        </details>
      ))}
    </div>
  )
}

export function SampleBadge() {
  return <span className="badge badge-sample">Ficha de ejemplo</span>
}

// Author slot: no invented people. Shows a placeholder until a real author page exists.
export function AuthorBox() {
  return (
    <aside className="card author" aria-label="Autor">
      <div className="avatar" aria-hidden="true">Foto</div>
      <div>
        <p className="title-md">Autor pendiente</p>
        <p className="small muted" style={{ margin: 0 }}>
          Aquí irá la persona real que firma esta página, con su experiencia y enlace a su ficha en /autores/.
        </p>
      </div>
    </aside>
  )
}

export function Icon({ name, size = 22 }) {
  const paths = {
    check: 'M5 12l4 4L19 6',
    doc: 'M7 3h7l5 5v13H7zM14 3v5h5',
    user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6',
    euro: 'M17 6.5A7 7 0 107 17.5M4 10h9M4 14h9',
    search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
    pin: 'M12 21s-7-6.3-7-12a7 7 0 0114 0c0 5.7-7 12-7 12zM12 11a2 2 0 100-4 2 2 0 000 4z',
    send: 'M4 12l16-8-6 16-2-6z',
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
