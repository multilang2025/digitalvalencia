import ContentPage, { contentMetadata } from '../../../components/ContentPage'
import { slugsUnder } from '../../../data/content'

// Every page is built in advance; an unknown address is a plain 404.
export const dynamicParams = false
export const generateStaticParams = () => slugsUnder('/servicios/')
export const generateMetadata = async ({ params }) => contentMetadata(`/servicios/${(await params).slug}/`)

export default async function Page({ params }) {
  return <ContentPage path={`/servicios/${(await params).slug}/`} crumbs={[['/servicios/', 'Servicios']]} />
}
