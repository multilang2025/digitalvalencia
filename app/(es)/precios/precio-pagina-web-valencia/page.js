import Link from 'next/link'
import { Breadcrumbs, JsonLd, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from '../../../components/ui'
import MergedContent from '../../../components/MergedContent'
import Cta from '../../../components/Cta'
import { CardImage, LevelArt } from '../../../components/PriceArt'
import { ClipboardCheck } from 'lucide-react'
import { PaintBrush, Translate, SlidersHorizontal, Camera, TreeStructure, UsersThree } from '@phosphor-icons/react/dist/ssr'
import { SEO_FROM, DEV_FROM, eur } from '../../../data/pricing'
import { hreflang } from '../../../data/i18n'
import { SITE, ORG_ID, pageMeta, fromOffer } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/precios/precio-pagina-web-valencia/', languages: hreflang('/precios/precio-pagina-web-valencia/') },
  title: { absolute: 'Precio de páginas web y SEO en Valencia: tarifas' },
  description: 'Tarifas de Digital Valencia: SEO mensual desde 300, 600 y 1.200 € al mes, automatización desde 1.500 € y apps a medida desde 4.000 €. Webs, con presupuesto.',
})

const FACTORS = [
  [PaintBrush, 'Diseño a medida o plantilla', 'Un diseño propio cuesta más que una plantilla adaptada.'],
  [Translate, 'Número de páginas e idiomas', 'Cada idioma añade traducción, revisión y SEO internacional (hreflang).'],
  [SlidersHorizontal, 'Funcionalidades', 'Reservas, pagos, áreas privadas o integraciones con ERP/CRM suben el coste.'],
  [Camera, 'Contenidos y fotos', 'Redacción, fotografía y vídeo suelen presupuestarse aparte.'],
  [TreeStructure, 'SEO de base', 'Arquitectura, velocidad y datos estructurados desde el inicio evitan rehacer después.'],
  [UsersThree, 'Quién la hace', 'Freelance, estudio o agencia: cambian precio, plazos y soporte.'],
]

// Same order as DEV_FROM: whose service image goes on each card.
const DEV_IMAGES = ['automatizacion-de-procesos', 'desarrollo-software-a-medida-valencia', 'seo-internacional']

const FAQ = [
  ['¿Cuánto cuesta una página web en Valencia?', 'Depende del número de páginas, los idiomas y las funciones, como reservas o tienda. Recibes el alcance y el presupuesto por escrito después de la auditoría gratuita.'],
  ['¿Por qué hay tanta diferencia de precio entre presupuestos?', 'Porque no se presupuesta lo mismo: compara páginas, funcionalidades, contenidos incluidos y soporte posterior.'],
  ['¿Puedo pagar la web, la tienda online o el SEO con el Kit Digital?', 'Ya no: el plazo para solicitar el Kit Digital terminó a finales de octubre de 2025. Los detalles están en la guía del Kit Digital.'],
  ['¿Qué incluye el SEO mensual?', 'Un plan por escrito, trabajo mensual de SEO local, técnico y de contenidos, y un informe mensual, sin permanencia. Se empieza con una auditoría gratuita de 20 minutos.'],
]

// The three monthly SEO levels shown on the page, attached to the SEO service node.
const seoTariffs = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE}/servicios/seo-valencia/#service`,
  name: 'Servicio de SEO en Valencia',
  url: `${SITE}/servicios/seo-valencia/`,
  provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: 'Digital Valencia' },
  offers: SEO_FROM.map((from) => fromOffer(from, metadata.alternates.canonical, 'month')),
}

export default function PrecioWeb() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <JsonLd data={seoTariffs} />
      <ArticleJsonLd headline={'Precio de páginas web y SEO en Valencia'} description={'Tarifas de Digital Valencia: SEO mensual desde 300, 600 y 1.200 € al mes, automatización desde 1.500 € y apps a medida desde 4.000 €. Webs, con presupuesto.'} path={'/precios/precio-pagina-web-valencia/'} lang={'es'} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Precios'], ['', 'Precio página web']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Precio de páginas web y SEO en Valencia</h1>
          <AnswerBox updated="diciembre de 2026">
            <p>
              El SEO mensual empieza <strong className="num">desde {eur(SEO_FROM[0])} al mes</strong>, con niveles de
              {' '}<strong className="num">{eur(SEO_FROM[1])}</strong> y <strong className="num">{eur(SEO_FROM[2])}</strong> al mes
              según el alcance. El desarrollo a medida empieza <strong className="num">desde {eur(DEV_FROM[0].from)}</strong>.
              Una web o una tienda online se presupuesta por escrito después de la auditoría gratuita.
            </p>
          </AnswerBox>

          <h2>SEO mensual: desde 300, 600 y 1.200 € al mes</h2>
          <div className="grid grid-3">
            {SEO_FROM.map((n, i) => (
              <div key={n} className="card">
                <LevelArt level={i + 1} />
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
          <h2>Desarrollo a medida: desde 1.500, 4.000 y 9.000 €</h2>
          <div className="grid grid-3">
            {DEV_FROM.map((d, i) => {
              const [title, text, href] = d.es
              return (
                <Link key={title} href={href} className="card card-link">
                  <CardImage service={DEV_IMAGES[i]} />
                  <p className="title-md">Desde</p>
                  <p className="num" style={{ fontSize: 32, lineHeight: '38px', fontWeight: 700, margin: '0 0 8px' }}>{eur(d.from)}</p>
                  <p className="small" style={{ margin: '0 0 4px', fontWeight: 700 }}>{title}</p>
                  <p className="small muted" style={{ margin: 0 }}>{text}</p>
                </Link>
              )
            })}
          </div>
          <p className="source">Precios sin IVA. El alcance y el presupuesto se entregan por escrito antes de empezar.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Páginas web y tiendas online: con presupuesto</h2>
          <div className="grid grid-2">
            <Link href="/servicios/diseno-web-valencia/" className="card card-link">
              <CardImage service="diseno-web-valencia" sizes="(max-width: 767px) 100vw, 600px" />
              <p className="title-md">Página web</p>
              <p className="small muted">Web nueva o rediseño, rápida, clara en el móvil y preparada para Google.</p>
              <p className="small" style={{ margin: 0, fontWeight: 700 }}>Presupuesto por escrito</p>
            </Link>
            <Link href="/servicios/tienda-online-valencia/" className="card card-link">
              <CardImage service="tienda-online-valencia" sizes="(max-width: 767px) 100vw, 600px" />
              <p className="title-md">Tienda online</p>
              <p className="small muted">Catálogo, pagos, envíos, textos legales y medición de ventas.</p>
              <p className="small" style={{ margin: 0, fontWeight: 700 }}>Presupuesto por escrito</p>
            </Link>
          </div>
          <p className="source">En Google Ads, el presupuesto de anuncios lo pagas directamente a la plataforma; la gestión se presupuesta aparte.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Qué hace subir o bajar el precio de una web</h2>
          <div className="grid grid-3">
            {FACTORS.map(([Glyph, t, d]) => (
              <div key={t} className="card">
                <div className="card-head">
                  <span className="icon-tile" aria-hidden="true"><Glyph size={28} weight="duotone" /></span>
                  <p className="title-md" style={{ margin: 0 }}>{t}</p>
                </div>
                <p className="small muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MergedContent path={metadata.alternates.canonical} />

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
            <h2>Precios de SEO y páginas web: preguntas frecuentes</h2>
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
