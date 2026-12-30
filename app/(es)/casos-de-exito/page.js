import MergedContent from '../../components/MergedContent'
import ContentHub from '../../components/ContentHub'
import { PostCards, Sections, contentMetadata } from '../../components/ContentPage'
import { content, contentEntries } from '../../data/content'

const PATH = '/casos-de-exito/'
export const metadata = contentMetadata(PATH)

export default function Casos() {
  const cases = contentEntries('case').filter((c) => c.path !== PATH)
  const { sections } = content(PATH)
  // Section 1 of the source page listed the same cases as cards; PostCards draws them here.
  return (
    <ContentHub path={PATH} label="Casos de éxito" items={cases}>
      <Sections sections={[sections[0]]} />
      <h2 style={{ marginTop: 48 }}>Los casos de éxito SEO detrás de las cifras</h2>
      <PostCards items={cases} />
      <MergedContent path={PATH} bare />
      <Sections sections={sections.slice(2)} />
    </ContentHub>
  )
}
