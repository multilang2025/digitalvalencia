import Link from 'next/link'
import { Breadcrumbs, JsonLd, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from '../../../components/ui'
import Cta from '../../../components/Cta'
import { ClipboardCheck } from 'lucide-react'
import { SEO_FROM, WEB_MARKET, SOURCES, eur } from '../../../data/pricing'
import { hreflang } from '../../../data/i18n'
import { SITE, ORG_ID, pageMeta, seoOffer } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/precios/precio-pagina-web-valencia/', languages: hreflang('/precios/precio-pagina-web-valencia/') },
  title: { absolute: 'Precios de SEO y de páginas web en Valencia' },
  description: 'SEO mensual desde 300, 600 y 1.200 € al mes, y cuánto cuesta una página web en España según el tipo: landing, corporativa, tienda online y a medida.',
})

const FACTORS = [
  ['Diseño a medida o plantilla', 'Un diseño propio cuesta más que una plantilla adaptada.'],
  ['Número de páginas e idiomas', 'Cada idioma añade traducción, revisión y SEO internacional (hreflang).'],
  ['Funcionalidades', 'Reservas, pagos, áreas privadas o integraciones con ERP/CRM suben el coste.'],
  ['Contenidos y fotos', 'Redacción, fotografía y vídeo suelen presupuestarse aparte.'],
  ['SEO de base', 'Arquitectura, velocidad y datos estructurados desde el inicio evitan rehacer después.'],
  ['Quién la hace', 'Freelance, estudio o agencia: cambian precio, plazos y soporte.'],
]

const FAQ = [
  ['¿Por qué hay tanta diferencia de precio entre presupuestos?', 'Porque no se presupuesta lo mismo: compara páginas, funcionalidades, contenidos incluidos y soporte posterior.'],
  ['¿Puedo pagar la web con el Kit Digital?', 'Ya no: el plazo para solicitar el Kit Digital terminó a finales de octubre de 2025. Los detalles están en la guía del Kit Digital.'],
  ['¿Qué incluye el SEO mensual?', 'Un plan por escrito, trabajo mensual de SEO local, técnico y de contenidos, y un informe mensual, sin permanencia. Empezamos con una auditoría gratuita de 20 minutos.'],
]

const range = (m) => (m.to ? `${eur(m.from)} - ${eur(m.to)}` : `desde ${eur(m.from)}`)

// The three monthly SEO levels shown on the page, attached to the SEO service node.
const seoTariffs = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE}/servicios/seo-valencia/#service`,
  name: 'Servicio de SEO en Valencia',
  url: `${SITE}/servicios/seo-valencia/`,
  provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: 'Digital Valencia' },
  offers: SEO_FROM.map((from) => seoOffer(from, metadata.alternates.canonical)),
}

export default function PrecioWeb() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <JsonLd data={seoTariffs} />
      <ArticleJsonLd headline={'Precios de SEO y de páginas web en Valencia'} description={'SEO mensual desde 300, 600 y 1.200 € al mes, y rangos de mercado de una página web en España.'} path={'/precios/precio-pagina-web-valencia/'} lang={'es'} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Precios'], ['', 'Precio página web']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Precios de SEO y de páginas web en Valencia</h1>
          <AnswerBox updated="diciembre 2026">
            <p>
              El SEO mensual empieza <strong className="num">desde {eur(SEO_FROM[0])} al mes</strong>, con niveles de
              {' '}<strong className="num">{eur(SEO_FROM[1])}</strong> y <strong className="num">{eur(SEO_FROM[2])}</strong> al mes
              según el alcance. Una página web en España cuesta, según el tipo, de unos {eur(300)} (landing) a más de {eur(3000)} (proyecto a medida).
            </p>
          </AnswerBox>

          <h2>SEO mensual: desde 300, 600 y 1.200 € al mes</h2>
          <div className="grid grid-3">
            {SEO_FROM.map((n) => (
              <div key={n} className="card">
                <p className="title-md">Desde</p>
                <p className="num" style={{ fontSize: 32, lineHeight: '38px', fontWeight: 700, margin: '0 0 8px' }}>{eur(n)}<span className="small muted"> /mes</span></p>
                <p className="small muted" style={{ margin: 0 }}>Plan por escrito, informe mensual y sin permanencia.</p>
              </div>
            ))}
          </div>
          <p className="source">El nivel se decide en la auditoría gratuita de 20 minutos, según el alcance de tu proyecto. <Link href="/servicios/seo-valencia/">Ver el servicio de SEO</Link>.</p>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <h2>Cuánto cuesta una página web en España: rangos de mercado</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Tipo de web</th><th className="r">Rango de mercado</th><th>Fuente</th></tr>
              </thead>
              <tbody>
                {WEB_MARKET.map((m) => (
                  <tr key={m.es}>
                    <td><strong>{m.es}</strong></td>
                    <td className="r num">{range(m)}</td>
                    <td className="small"><a href={SOURCES[m.src].url} rel="noopener" target="_blank">{SOURCES[m.src].es}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Rangos publicados por terceros para el mercado español; sirven de referencia y no son una tarifa de Digital Valencia. Para un precio de tu proyecto, pide presupuesto.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Qué hace subir o bajar el precio</h2>
          <div className="grid grid-3">
            {FACTORS.map(([t, d]) => (
              <div key={t} className="card">
                <p className="title-md">{t}</p>
                <p className="small muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="band">
            <h3>¿Quieres un precio para tu proyecto?</h3>
            <p>Describe lo que necesitas y recibes un presupuesto a medida.</p>
            <Cta href="/presupuesto/?servicio=web" icon={ClipboardCheck}>Pide presupuesto</Cta>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Preguntas frecuentes</h2>
            <Faq items={FAQ} />
          </div>
          <AuthorBox />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Servicios y ayudas relacionados' items={[['/servicios/seo-valencia/', 'Servicio de SEO en Valencia', 'Plan por escrito, informe mensual y sin permanencia.'], ['/servicios/seo-tecnico/', 'SEO técnico', 'Correcciones de rastreo, indexación y velocidad.'], ['/servicios/google-ads-valencia/', 'Google Ads / SEM', 'Campañas con seguimiento hasta la consulta cualificada.'], ['/ecosistema/ayudas-subvenciones/kit-digital/', 'Kit Digital: importes y estado actual', 'Qué fue el programa y cómo quedó.']]} />
        </div>
      </section>
    </main>
  )
}
