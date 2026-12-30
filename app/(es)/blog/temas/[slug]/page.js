import ContentHub, { TopicLinks } from '../../../../components/ContentHub'
import { PostCards, contentMetadata } from '../../../../components/ContentPage'
import { TOPICS, posts } from '../../../../data/content'

export const dynamicParams = false
export const generateStaticParams = () => Object.keys(TOPICS).map((slug) => ({ slug }))
export const generateMetadata = async ({ params }) => contentMetadata(`/blog/temas/${(await params).slug}/`)

export default async function Topic({ params }) {
  const { slug } = await params
  const items = posts().filter((p) => p.topic === slug)
  return (
    <ContentHub path={`/blog/temas/${slug}/`} crumbs={[['/blog/', 'Blog']]} label={TOPICS[slug]} items={items}>
      <h2>Todos los artículos: {TOPICS[slug]}</h2>
      <PostCards items={items} />
      <h2 style={{ marginTop: 48 }}>Otros temas del blog</h2>
      <TopicLinks topics={Object.fromEntries(Object.entries(TOPICS).filter(([s]) => s !== slug))} />
    </ContentHub>
  )
}
