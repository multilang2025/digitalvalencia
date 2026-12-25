import Link from 'next/link'
import HeroBackdrop from '../../components/HeroBackdrop'
import { hreflang } from '../../data/i18n'
import { Breadcrumbs, ItemListJsonLd } from '../../components/ui'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/guias/', languages: hreflang('/guias/') },
  title: 'Guías de marketing digital',
  description: 'Guías prácticas de SEO local, Google Business Profile, Google Analytics 4, Google Ads y ayudas públicas para empresas de Valencia.',
})

const GUIDES = [
  ['/guias/seo/seo-local/', 'SEO', 'SEO local: cómo aparecer cuando te buscan cerca'],
  ['/guias/seo/google-business-profile/', 'SEO', 'Google Business Profile: cómo optimizar tu ficha'],
  ['/guias/web/core-web-vitals/', 'Web', 'Core Web Vitals: qué son y qué valores debe tener tu web'],
  ['/guias/analitica-web/ga4/', 'Analítica web', 'Configurar Google Analytics 4: pasos para tu web'],
  ['/guias/analitica-web/google-tag-manager/', 'Analítica web', 'Google Tag Manager: qué es y cómo configurarlo'],
  ['/guias/publicidad/google-ads/', 'Publicidad', 'Google Ads para negocios locales'],
  ['/guias/marketing/marca-blanca/', 'Marketing', 'Marca blanca o trato directo: quién hace tu marketing'],
  ['/guias/tramites/certificado-digital-valencia/', 'Trámites', 'Certificado digital en Valencia: cómo sacarlo paso a paso'],
  ['/ecosistema/ayudas-subvenciones/kit-digital/', 'Ayudas', 'Kit Digital: importes y estado actual'],
  ['/ecosistema/ayudas-subvenciones/', 'Ayudas', 'Ayudas para digitalizar tu pyme: estado actual'],
  ['/ecosistema/aceleradoras/', 'Ecosistema', 'Aceleradoras de startups en Valencia: cómo elegir'],
  ['/ecosistema/startups-valencia/', 'Ecosistema', 'El ecosistema de startups de Valencia'],
]

export default function Guias() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ItemListJsonLd path={metadata.alternates.canonical} items={GUIDES.map(([href, , title]) => [href, title])} />
      <section className="hero">
        <HeroBackdrop />
        <div className="container">
          <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Guías']]} />
          <div className="section" style={{ paddingTop: 24 }}>
            <h1>Guías de marketing digital</h1>
            <p className="muted" style={{ maxWidth: 720 }}>
              Guías prácticas para decidir y ejecutar mejor: analítica, publicidad, SEO y ayudas, pensadas para empresas de Valencia. Si prefieres un plan a tu medida, mira la <Link href="/servicios/consultoria-marketing-digital-valencia/">consultoría con plan de marketing digital por escrito</Link>.
            </p>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="section" style={{ paddingTop: 32 }}>
          <div className="grid grid-2">
            {GUIDES.map(([href, tag, title]) => (
              <Link key={href} href={href} className="card card-link">
                <span className="chip">{tag}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
