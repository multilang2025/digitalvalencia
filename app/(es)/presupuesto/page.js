import { Suspense } from 'react'
import { Breadcrumbs } from '../../components/ui'
import { hreflang } from '../../data/i18n'
import QuoteForm from './QuoteForm'
import { pageMeta } from '../../data/seo'
import { SEO_FROM, DEV_FROM, eur } from '../../data/pricing'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/presupuesto/', languages: hreflang('/presupuesto/') },
  title: { absolute: 'Presupuesto de SEO, página web y publicidad en Valencia' },
  description: 'Pide presupuesto de SEO, web, publicidad o automatización en Valencia en tres pasos, o empieza con una auditoría gratuita de 20 minutos.',
})

export default function Presupuesto() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 880 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Pide presupuesto']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Pide presupuesto o una auditoría gratuita</h1>
          <p className="lead">Tres pasos, dos minutos. Recibes una propuesta a medida, por escrito, para SEO, web, publicidad, analítica o automatización. SEO desde 300 € al mes, sin permanencia.</p>
          <Suspense fallback={null}>
            <QuoteForm />
          </Suspense>
          <h2 style={{ marginTop: 48 }}>Qué recibes al pedir presupuesto</h2>
          <ul>
            <li>Una propuesta por escrito con el alcance, lo que incluye y lo que queda fuera.</li>
            <li>Un precio según tu proyecto: el SEO empieza desde {eur(SEO_FROM[0])} al mes y la automatización de un proceso, desde {eur(DEV_FROM[0].from)}, ambos sin IVA.</li>
            <li>Condiciones sin permanencia en los servicios mensuales.</li>
          </ul>
          <h2 style={{ marginTop: 32 }}>Qué es la auditoría gratuita de 20 minutos</h2>
          <p>La auditoría gratuita es una revisión de 20 minutos de tu web y de tu visibilidad en Google. Te ayuda a decidir qué conviene hacer primero, sin compromiso de contratar.</p>
        </div>
      </div>
    </main>
  )
}
