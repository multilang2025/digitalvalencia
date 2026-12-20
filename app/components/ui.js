import Link from 'next/link'
import { Check, FileText, UserRound, Euro, Search, CalendarDays, MapPin, Send } from 'lucide-react'

const SITE = 'https://digitalvalencia.com'

function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

// Crumbs with an empty href render as plain text (hub page not built yet) and are left out of the schema.
export function Breadcrumbs({ items, label = 'Migas de pan' }) {
  const listed = items.filter(([href], i) => href || i === items.length - 1)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: listed.map(([href, label], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      ...(href ? { item: SITE + href } : {}),
    })),
  }
  return (
    <nav className="crumbs" aria-label={label}>
      <JsonLd data={schema} />
      <ol>
        {items.map(([href, label], i) => (
          <li key={label}>
            {i < items.length - 1 && href ? (
              <Link href={href}>{label}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? 'page' : undefined}>{label}</span>
            )}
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
  const plain = items.every(([q, a]) => typeof q === 'string' && typeof a === 'string')
  const schema = plain && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  return (
    <div className="faq">
      {schema && <JsonLd data={schema} />}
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

const ICONS = { check: Check, doc: FileText, user: UserRound, euro: Euro, search: Search, cal: CalendarDays, pin: MapPin, send: Send }

export function Icon({ name, size = 22 }) {
  const Glyph = ICONS[name]
  return Glyph ? <Glyph size={size} strokeWidth={1.75} aria-hidden="true" /> : null
}
