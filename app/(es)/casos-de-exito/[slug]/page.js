import ContentPage, { contentMetadata } from '../../../components/ContentPage'
import { slugsUnder } from '../../../data/content'

// Every page is built in advance; an unknown address is a plain 404.
export const dynamicParams = false
export const generateStaticParams = () => slugsUnder('/casos-de-exito/')
export const generateMetadata = async ({ params }) => contentMetadata(`/casos-de-exito/${(await params).slug}/`)

export default async function Page({ params }) {
  return <ContentPage path={`/casos-de-exito/${(await params).slug}/`} crumbs={[['/casos-de-exito/', 'Casos de éxito']]} />
}
