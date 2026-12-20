import { notFound } from 'next/navigation'
import ServicePage, { serviceMetadata } from '../../../../components/ServicePage'
import { SERVICES_EN, bySlugEn } from '../../../../data/services-en'

export const dynamicParams = false

export function generateStaticParams() {
  return SERVICES_EN.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  if (!bySlugEn(slug)) return {}
  return serviceMetadata(slug, 'en')
}

export default async function Page({ params }) {
  const { slug } = await params
  if (!bySlugEn(slug)) notFound()
  return <ServicePage slug={slug} lang="en" />
}
