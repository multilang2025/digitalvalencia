import Link from 'next/link'
import ContentHub, { TopicLinks } from '../../components/ContentHub'
import { PostCards, contentMetadata } from '../../components/ContentPage'
import { TOPICS, posts } from '../../data/content'

export const metadata = contentMetadata('/blog/')

export default function Blog() {
  const all = posts()
  const rest = all.filter((p) => !p.topic)
  return (
    <ContentHub path="/blog/" label="Blog" items={all}>
      <TopicLinks topics={TOPICS} />
      {Object.entries(TOPICS).map(([slug, name]) => (
        <section key={slug} style={{ marginTop: 48 }}>
          <h2><Link href={`/blog/temas/${slug}/`}>{name}</Link></h2>
          <PostCards items={all.filter((p) => p.topic === slug)} />
        </section>
      ))}
      {rest.length > 0 && <section style={{ marginTop: 48 }}><h2>Otros artículos</h2><PostCards items={rest} /></section>}
      <section style={{ marginTop: 48 }}>
        <h2>Una checklist para empezar hoy</h2>
        <p>Compara tu web con la de tus rivales con la <Link href="/checklist-analisis-de-competencia/">checklist de análisis de la competencia</Link>, paso a paso.</p>
      </section>
    </ContentHub>
  )
}
