import Rich from './Rich'
import { imageUrl } from '../data/images'
import Link from 'next/link'
import Image from 'next/image'
import { Check, FileText, UserRound, Euro, Search, CalendarDays, MapPin, Send } from 'lucide-react'

import { SITE, ORG_ID, PERSON_ID, articleDates, cardUrl } from '../data/seo'

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

// Crumbs with an empty href render as plain text (hub page not built yet) and are left out of the schema.
// `path` is the page's own address: it closes the list and links it to the WebPage node (PageJsonLd).
export function Breadcrumbs({ items, path, label = path?.startsWith('/en/') ? 'Breadcrumbs' : 'Migas de pan' }) {
  const listed = items.filter(([href], i) => href || i === items.length - 1)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    ...(path && { '@id': `${SITE}${path}#breadcrumb` }),
    itemListElement: listed.map(([href, label], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      ...(href || path ? { item: SITE + (href || path) } : {}),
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

export function AnswerBox({ children, updated, label = 'Actualizado' }) {
  return (
    <div className="answer">
      {children}
      {updated && <p className="small muted" style={{ marginTop: 12 }}>{label}: {updated}</p>}
    </div>
  )
}

// Visual FAQ only: no FAQPage JSON-LD (Google no longer shows that rich result for business sites; owner, 2026-12-20).
export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <div>{typeof a === 'string' ? <Rich text={a} /> : a}</div>
        </details>
      ))}
    </div>
  )
}

// Author box: Mike Bastin (founder of BeTranslated, multilingual search). Bio facts as on ServicePage.js and mikebastin.com.
export function AuthorBox({ lang = 'es' }) {
  const en = lang === 'en'
  return (
    <aside className="card author" aria-label={en ? 'Author' : 'Autor'}>
      <Image src="mike-bastin" alt="Mike Bastin" width={96} height={96} className="avatar avatar-photo" />
      <div>
        <p className="title-md"><Link href={en ? '/en/about/' : '/sobre-nosotros/'}>Mike Bastin</Link></p>
        <p className="small muted" style={{ margin: 0 }}>
          {en
            ? <>Founder of <a href="https://betranslated.es/" rel="noopener" target="_blank">BeTranslated</a>, with more than two decades in multilingual search. More at <a href="https://mikebastin.com/" rel="noopener" target="_blank">mikebastin.com</a>.</>
            : <>Fundador de <a href="https://betranslated.es/" rel="noopener" target="_blank">BeTranslated</a>, con más de dos décadas en búsqueda multilingüe. Más información en <a href="https://mikebastin.com/" rel="noopener" target="_blank">mikebastin.com</a>.</>}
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

// `citations`: official sources linked on the page, [[label, url]].
// `image`: the page's own photo, if it has one; the social card is always listed.
// Article markup for guides and informational pages. Author is the Person node defined in OrganizationJsonLd (Mike Bastin).
export function ArticleJsonLd({ headline, description, path, lang = 'es', image, citations = [] }) {
  const dates = articleDates(path)
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${SITE}${path}#article`,
        headline,
        description,
        inLanguage: lang,
        ...(dates && { datePublished: dates.published, dateModified: dates.modified }),
        image: [...(image ? [SITE + imageUrl(image, 1600)] : []), cardUrl(path)],
        mainEntityOfPage: { '@id': `${SITE}${path}#webpage` },
        ...(citations.length && { citation: citations.map(([name, url]) => ({ '@type': 'CreativeWork', name, url })) }),
        author: { '@type': 'Person', '@id': PERSON_ID, name: 'Mike Bastin', url: 'https://mikebastin.com/' },
        publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'Digital Valencia' },
      }}
    />
  )
}

// ItemList for hub pages (services, guides, events): one entry per child page. `path` is the hub's own address.
export function ItemListJsonLd({ items, path }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        '@id': `${SITE}${path}#list`,
        mainEntityOfPage: { '@id': `${SITE}${path}#webpage` },
        numberOfItems: items.length,
        itemListElement: items.map(([path, name], i) => ({ '@type': 'ListItem', position: i + 1, name, url: path.startsWith('http') ? path : SITE + path })),
      }}
    />
  )
}

// Contextual "keep reading" cards: every guide, price and grant page points to the services and guides it supports.
export function RelatedLinks({ title, items }) {
  return (
    <div style={{ marginTop: 40 }}>
      <h2>{title}</h2>
      <div className="grid grid-2">
        {items.map(([href, label, desc]) => (
          <Link key={href} href={href} className="card card-link">
            <p className="title-md" style={{ margin: 0 }}>{label}</p>
            {desc && <p className="small muted" style={{ margin: '4px 0 0' }}>{desc}</p>}
          </Link>
        ))}
      </div>
    </div>
  )
}
