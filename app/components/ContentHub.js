import '../content.css'
import Link from 'next/link'
import HeroBackdrop from './HeroBackdrop'
import { Breadcrumbs, ItemListJsonLd } from './ui'
import PageJsonLd from './PageJsonLd'
import { contentMetadata } from './ContentPage'
import { content } from '../data/content'

// Heading band shared by the blog, its topics and the case studies.
export default function ContentHub({ path, crumbs = [], label, items, children }) {
  const c = content(path)
  return (
    <main>
      <PageJsonLd meta={contentMetadata(path)} />
      <ItemListJsonLd path={path} items={items.map((p) => [p.path, p.h1])} />
      <section className="hero">
        <HeroBackdrop />
        <div className="container">
          <Breadcrumbs path={path} items={[['/', 'Inicio'], ...crumbs, ['', label]]} />
          <div className="section" style={{ paddingTop: 24 }}>
            <h1>{c.h1}</h1>
            {[c.subhead, ...c.lead].filter(Boolean).map((p) => <p key={p} className="lead">{p}</p>)}
            {!c.subhead && !c.lead.length && <p className="lead">{c.description}</p>}
          </div>
        </div>
      </section>
      <div className="container"><div className="section" style={{ paddingTop: 32 }}>{children}</div></div>
    </main>
  )
}

export function TopicLinks({ topics }) {
  return <p className="row">{Object.entries(topics).map(([slug, name]) => <Link key={slug} href={`/blog/temas/${slug}/`} className="chip" style={{ textDecoration: 'none' }}>{name}</Link>)}</p>
}
