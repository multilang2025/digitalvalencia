import { Suspense } from 'react'
import { Breadcrumbs } from '../components/ui'
import QuoteForm from './QuoteForm'

export const metadata = {
  alternates: { canonical: '/presupuesto/' },
  title: 'Pide presupuesto a agencias digitales',
  description: 'Cuéntanos tu proyecto digital en Valencia en tres pasos: tipo de servicio, presupuesto orientativo y plazos.',
}

export default function Presupuesto() {
  return (
    <main>
      <div className="container" style={{ maxWidth: 880 }}>
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Pide presupuesto']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Pide presupuesto</h1>
          <p className="lead">Tres pasos, dos minutos. Te enviamos hasta 3 presupuestos de agencias verificadas.</p>
          <Suspense fallback={null}>
            <QuoteForm />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
