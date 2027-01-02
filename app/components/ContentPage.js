import '../content.css'
import Link from 'next/link'
import { ClipboardCheck } from 'lucide-react'
import { ArticleJsonLd, AuthorBox, Breadcrumbs, JsonLd } from './ui'
import PageJsonLd from './PageJsonLd'
import Cta from './Cta'
import { SITE, ORG_ID, cardUrl, pageMeta } from '../data/seo'
import { TOPICS, content, contentEntries, crossLanguages, posts } from '../data/content'

const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

// Pages moved from mikebastin.com/es/: article, service, case study and single pages. Texts and outside links are kept as they were.
export function contentMetadata(path) {
  const c = content(path)
  return pageMeta({
    alternates: { canonical: path, languages: crossLanguages(path, c.alternates) },
    title: { absolute: c.title },
    description: c.description,
  })
}

export function PostCards({ items }) {
  return (
    <div className="grid grid-3">
      {items.map((p) => (
        <Link key={p.path} href={p.path} className="card card-link">
          {p.image && <img src={p.image} alt="" width="1200" height="630" loading="lazy" className="card-image mig-cover" />}
          <p className="title-md">{p.h1}</p>
          <p className="small muted" style={{ margin: 0 }}>{p.text}</p>
        </Link>
      ))}
    </div>
  )
}

export const Sections = ({ sections }) => sections.map((s, i) => (
  <section key={i} className={`mig mig-${s.kind}${s.kind === 'body' ? ' pp' : ' post-body'}`} dangerouslySetInnerHTML={{ __html: s.html }} />
))

function outline(sections) {
  return sections.filter((s) => s.kind === 'body').flatMap((s) => [...s.html.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => [m[1], m[2].replace(/<[^>]+>/g, '')]))
}

export default function ContentPage({ path, crumbs }) {
  const c = content(path)
  const post = c.type === 'post'
  const toc = post ? outline(c.sections) : []
  const cases = c.type === 'case' ? contentEntries('case').filter((x) => x.path !== '/casos-de-exito/') : []
  const at = cases.findIndex((x) => x.path === path)
  const related = cases.length ? [1, 2, 3].map((n) => cases[(at + n) % cases.length]) : post
    ? [...posts().filter((p) => p.topic && p.topic === c.topic), ...posts().filter((p) => p.topic !== c.topic)].filter((p) => p.path !== path).slice(0, 3)
    : []
  return (
    <main>
      <PageJsonLd meta={contentMetadata(path)} />
      {post && <ArticleJsonLd headline={c.h1} description={c.description} path={path} />}
      {c.type === 'service' && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${SITE}${path}#service`,
            name: c.h1,
            serviceType: c.name,
            description: c.description,
            url: SITE + path,
            image: cardUrl(path),
            provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: 'Digital Valencia' },
            mainEntityOfPage: { '@id': `${SITE}${path}#webpage` },
          }}
        />
      )}
      <div className="container mig-page">
        <Breadcrumbs path={path} items={[['/', 'Inicio'], ...crumbs, ['', c.name || c.h1]]} />
        <article className="section" style={{ paddingTop: 24 }}>
          {c.topic && <p className="eyebrow"><Link href={`/blog/temas/${c.topic}/`}>{TOPICS[c.topic]}</Link></p>}
          <h1>{c.h1}</h1>
          {c.subhead && <p className="mig-subhead">{c.subhead}</p>}
          {(c.lead.length ? c.lead : post ? [c.description] : []).map((p) => <p key={p} className="lead">{p}</p>)}
          {post && (
            <p className="small muted">
              Por <Link href="/sobre-nosotros/">Mike Bastin</Link> · Publicado el {day(c.published)}
              {c.modified > c.published && <> · Actualizado el {day(c.modified)}</>}
            </p>
          )}
          {!post && <div className="row" style={{ margin: '24px 0' }}><Cta href="/presupuesto/?servicio=auditoria" icon={ClipboardCheck}>Auditoría gratuita</Cta>{c.heroLinks.map(([href, label]) => <a key={href} href={href} className="btn btn-outline" rel="noopener noreferrer" target="_blank">{label}</a>)}</div>}
          {c.cover && <img src={c.cover} alt="" width="1200" height="630" fetchPriority="high" className="guide-image mig-cover" />}
          {toc.length >= 3 && (
            <details className="mig-toc card">
              <summary>En este artículo</summary>
              <ol>{toc.map(([id, label]) => <li key={id}><a href={`#${id}`} dangerouslySetInnerHTML={{ __html: label }} /></li>)}</ol>
            </details>
          )}
          <Sections sections={c.sections} />
          {post && <div style={{ marginTop: 40 }}><AuthorBox /></div>}
        </article>
        {related.length > 0 && (
          <section className="section" style={{ paddingTop: 0 }}>
            <h2>{post ? 'Más artículos sobre el mismo tema' : 'Otros casos de éxito'}</h2>
            <PostCards items={related} />
          </section>
        )}
      </div>
    </main>
  )
}
