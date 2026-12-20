import { Suspense } from 'react'
import { Breadcrumbs } from '../../components/ui'
import { hreflang } from '../../data/i18n'
import QuoteForm from './QuoteForm'

export const metadata = {
  alternates: { canonical: '/presupuesto/', languages: hreflang('/presupuesto/') },
  title: 'Pide presupuesto o una auditoría gratuita',
  description: 'Cuéntanos tu proyecto digital en Valencia en tres pasos: tipo de servicio, presupuesto orientativo y plazos.',
}

export default function Presupuesto() {
  return (
    <main>
      <div className="container" style={{ maxWidth: 880 }}>
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Pide presupuesto']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Pide presupuesto</h1>
          <p className="lead">Tres pasos, dos minutos. Te respondemos con una propuesta a medida.</p>
          <Suspense fallback={null}>
            <QuoteForm />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
