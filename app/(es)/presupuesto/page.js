import { Suspense } from 'react'
import { Breadcrumbs } from '../../components/ui'
import { hreflang } from '../../data/i18n'
import QuoteForm from './QuoteForm'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/presupuesto/', languages: hreflang('/presupuesto/') },
  title: 'Pide presupuesto o una auditoría gratuita',
  description: 'Cuéntanos tu proyecto digital en Valencia en tres pasos: tipo de servicio, presupuesto orientativo y plazos.',
})

export default function Presupuesto() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 880 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Pide presupuesto']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Pide presupuesto</h1>
          <p className="lead">Tres pasos, dos minutos. Recibes una propuesta a medida.</p>
          <Suspense fallback={null}>
            <QuoteForm />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
