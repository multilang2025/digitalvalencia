import Link from 'next/link'
import { Breadcrumbs, AnswerBox, ItemListJsonLd } from '../../components/ui'
import { SERVICES, CASES } from '../../data/services'
import { hreflang } from '../../data/i18n'
import MergedContent from '../../components/MergedContent'
import { contentEntries } from '../../data/content'
import Cta from '../../components/Cta'
import ServiceGroups from '../../components/ServiceGroups'
import { ClipboardCheck } from 'lucide-react'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/servicios/', languages: hreflang('/servicios/') },
  title: { absolute: 'Agencia de marketing digital en Valencia: servicios' },
  description:
    'Agencia de marketing digital en Valencia: SEO, SEO para IA, Google Ads y analítica web. Auditoría gratuita de 20 minutos, plan por escrito y sin permanencia.',
})

export default function Servicios() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={SERVICES.map((x) => [`/servicios/${x.slug}/`, x.h1])} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Servicios']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Agencia de marketing digital en Valencia: servicios</h1>
          <AnswerBox>
            <p>
              ¿Buscas una agencia de marketing en Valencia porque tu empresa no consigue los clientes online que espera? Con SEO, SEO para IA, publicidad en
              Google y analítica empiezas con una auditoría gratuita de 20 minutos, recibes el alcance por escrito y
              trabajas mes a mes, sin permanencia.
            </p>
          </AnswerBox>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <ServiceGroups services={SERVICES} lang="es" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>SEO por idioma, traducción y localización</h2>
          <div className="grid grid-3">
            {contentEntries('service').map((x) => (
              <Link key={x.path} href={x.path} className="card card-link">
                <p className="title-md">{x.name || x.h1}</p>
                <p className="small muted" style={{ margin: 0 }}>{x.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MergedContent path="/servicios/" />

      <section className="section">
        <div className="container">
          <h2>Casos reales</h2>
          <div className="grid grid-2">
            {CASES.map((c) => (
              <div key={c.name} className="card">
                <h3>{c.name}</h3>
                <p className="muted" style={{ margin: 0 }}>{c.text}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 24 }}><Link href="/casos-de-exito/">Todos los casos de éxito</Link></p>
          <div className="row" style={{ marginTop: 24 }}>
            <Cta href="/presupuesto/?servicio=auditoria" icon={ClipboardCheck}>Auditoría gratuita</Cta>
          </div>
        </div>
      </section>
    </main>
  )
}
