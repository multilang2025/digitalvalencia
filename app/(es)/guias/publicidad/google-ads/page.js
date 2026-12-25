import Link from 'next/link'
import { hreflang } from '../../../../data/i18n'
import { Breadcrumbs, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from '../../../../components/ui'
import GuideImage from '../../../../components/GuideImage'
import { pageMeta } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'
import { SideArt } from '../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/guias/publicidad/google-ads/', languages: hreflang('/guias/publicidad/google-ads/') },
  title: { absolute: 'Google Ads para negocios locales: cómo funciona' },
  description: 'Guía práctica de Google Ads (antes Google AdWords): tipos de campaña, segmentación local, pujas y medición para empresas de Valencia.',
})

const TYPES = [
  ['Búsqueda', 'Anuncios de texto cuando alguien busca lo que ofreces. Es la campaña más directa para captar clientes con intención.'],
  ['Performance Max', 'Una sola campaña que reparte el presupuesto entre Búsqueda, YouTube, Display, Gmail y Maps con automatización.'],
  ['Display', 'Anuncios gráficos en webs y apps de la red de Google. Útil para remarketing y notoriedad.'],
  ['Vídeo', 'Anuncios en YouTube, para dar a conocer una marca o un producto.'],
]

const LOCAL = [
  'Segmenta por ubicación (Valencia ciudad, un radio alrededor de tu local o los municipios que atiendes) y usa «presencia» en lugar de «interés».',
  'Añade recursos de ubicación y de llamada para aparecer con dirección y teléfono.',
  'Programa los anuncios en tu horario de atención si dependes de llamadas.',
  'Mide conversiones reales (formularios, llamadas, WhatsApp) antes de activar estrategias de puja automáticas.',
]

const FAQ = [
  ['¿Google Ads y Google AdWords son lo mismo?', 'Sí. Google cambió el nombre de AdWords a Google Ads en 2018. Las guías antiguas que hablan de AdWords se refieren a la misma plataforma, aunque muchas funciones han cambiado.'],
  ['¿Cuánto hay que invertir?', 'No hay mínimo. Pagas por clic y el coste depende de la competencia de cada palabra clave en tu sector y zona. Estimarlo con el Planificador de palabras clave es el primer paso.'],
  ['¿Qué es el nivel de calidad?', 'Una puntuación de 1 a 10 que estima la relevancia de anuncio, palabra clave y página de destino. A mejor calidad, menor coste por clic para la misma posición.'],
  ['¿Lo gestiono yo o una agencia?', 'Una cuenta pequeña se puede gestionar con formación básica. Si el gasto crece o hay varias campañas, una agencia especializada suele recuperar su coste mejorando la rentabilidad.'],
]

export default function GoogleAds() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Google Ads para negocios locales: cómo funciona y por dónde empezar'} description={'Guía práctica de Google Ads: tipos de campaña, segmentación local, pujas y medición para empresas de Valencia.'} path={'/guias/publicidad/google-ads/'} lang={'es'} image="guides/google-ads" />
      <div className="container" style={{ maxWidth: 880 }}>
        <SideArt kind="signal" />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['/guias/', 'Guías'], ['', 'Google Ads']]} />
        <article className="section" style={{ paddingTop: 24 }}>
          <h1>Google Ads para negocios locales: cómo funciona y por dónde empezar</h1>
          <GuideImage guide="google-ads" lang="es" />
          <AnswerBox updated="diciembre de 2026">
            <p>
              Google Ads (antes Google AdWords) es la plataforma de publicidad de Google: muestras anuncios en el buscador,
              YouTube, Maps y webs asociadas, y pagas normalmente solo cuando alguien hace clic. Para un negocio local, lo
              más rentable suele ser empezar con campañas de Búsqueda segmentadas a tu zona.
            </p>
          </AnswerBox>

          <h2>Tipos de campaña de Google Ads</h2>
          <div className="grid grid-2">
            {TYPES.map(([t, d]) => (
              <div key={t} className="card">
                <p className="title-md">{t}</p>
                <p className="small muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>

          <h2>Claves de Google Ads para un negocio local en Valencia</h2>
          <ul>
            {LOCAL.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p>
            Para medir bien las conversiones, empieza por <Link href="/guias/analitica-web/google-tag-manager/">Google Tag Manager</Link>.
          </p>

          <h2>Google Ads para tu negocio: preguntas frecuentes</h2>
          <Faq items={FAQ} />

          <div className="band" style={{ marginTop: 32 }}>
            <h2 style={{ marginTop: 0 }}>¿Prefieres que lo lleve un profesional?</h2>
            <p>Mira qué incluye la <Link href="/servicios/google-ads-valencia/">agencia de Google Ads en Valencia</Link>, o describe tu caso y recibes una propuesta para plantear tus campañas.</p>
            <Link href="/presupuesto/" className="btn btn-outline">Pedir presupuesto</Link>
          </div>

          <div className="card" style={{ marginTop: 32 }}>
            <p className="small muted" style={{ margin: 0 }}>
              ¿Llegaste desde un enlace antiguo? Esta guía sustituye a la página de la jornada «Novedades en Google AdWords»
              que se publicó en este dominio. Las próximas jornadas están en <Link href="/eventos/">eventos</Link>.
            </p>
          </div>
          <div style={{ marginTop: 32 }}><AuthorBox /></div>
                  <RelatedLinks
            title='Sigue leyendo'
            items={[['/servicios/google-ads-valencia/', 'Servicio de Google Ads / SEM', 'Campañas con seguimiento hasta la consulta cualificada.'], ['/guias/analitica-web/ga4/', 'Configurar Google Analytics 4', 'Eventos clave para medir tus conversiones.'], ['/guias/analitica-web/google-tag-manager/', 'Google Tag Manager: qué es y cómo configurarlo', 'Mide conversiones reales antes de pujar.'], ['/precios/precio-pagina-web-valencia/', 'Precios de SEO y de páginas web', 'SEO mensual desde 300 € y desarrollo desde 1.500 €.']]}
          />
        </article>
      </div>
    </main>
  )
}
