import ContentPage, { contentMetadata } from '../../components/ContentPage'

const PATH = '/checklist-analisis-de-competencia/'
export const metadata = contentMetadata(PATH)

export default function Page() {
  return <ContentPage path={PATH} crumbs={[['/blog/', 'Blog']]} />
}
