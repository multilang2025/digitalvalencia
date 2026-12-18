import { Suspense } from 'react'
import { Breadcrumbs } from '../components/ui'
import QuoteForm from './QuoteForm'

export const metadata = {
  title: 'Pide presupuesto a agencias digitales de Valencia',
  description: 'Cuéntanos tu proyecto en 3 pasos y recibe hasta 3 presupuestos de agencias verificadas en Valencia.',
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
