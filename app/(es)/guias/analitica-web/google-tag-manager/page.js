import Link from 'next/link'
import { hreflang } from '../../../../data/i18n'
import { Breadcrumbs, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from '../../../../components/ui'
import GuideImage from '../../../../components/GuideImage'
import { pageMeta } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'
import { SideArt } from '../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/guias/analitica-web/google-tag-manager/', languages: hreflang('/guias/analitica-web/google-tag-manager/') },
  title: { absolute: 'Google Tag Manager: qué es y cómo configurarlo' },
  description: 'Qué es Google Tag Manager, para qué sirve, si es gratis, dónde está el ID de contenedor y cómo configurarlo paso a paso con GA4 y consentimiento.',
})

const PARTS = [
  ['Contenedor', 'El fragmento de código que instalas una sola vez en la web. Todo lo demás se gestiona desde el panel de GTM sin tocar el código.'],
  ['Etiquetas', 'Lo que se ejecuta: la etiqueta de Google (GA4), las conversiones de Google Ads, el píxel de Meta o cualquier script de medición.'],
  ['Activadores', 'Cuándo se ejecuta cada etiqueta: al cargar una página, al hacer clic, al enviar un formulario o cuando llega un evento al dataLayer.'],
  ['Variables', 'Los datos que usan etiquetas y activadores: la URL, el texto de un botón, el importe de una compra o un ID de medición.'],
]

const STEPS = [
  'Crea una cuenta y un contenedor web en tagmanager.google.com.',
  'Instala los dos fragmentos del contenedor en todas las páginas (en el <head> y justo después de <body>).',
  'Configura el modo de consentimiento antes que ninguna etiqueta de medición: en el Espacio Económico Europeo es obligatorio para usar audiencias y conversiones de Google.',
  'Añade la etiqueta de Google con tu ID de GA4 y actívala en todas las páginas.',
  'Crea los eventos clave (formularios enviados, clics en teléfono o WhatsApp, compras) con sus activadores.',
  'Comprueba todo en el modo Vista previa (Tag Assistant) antes de publicar la versión.',
]

const FAQ = [
  ['¿Google Tag Manager es gratis?', 'Sí, la versión estándar es gratuita. Lo que puede tener coste es el trabajo de configurarlo y mantenerlo, o el alojamiento si añades etiquetado en servidor.'],
  ['¿Dónde está el ID de contenedor de Google Tag Manager?', 'En la barra superior del espacio de trabajo, junto al nombre del contenedor. Empieza por GTM- y es el mismo que aparece en el código instalado en tu web.'],
  ['¿Qué diferencia hay entre la etiqueta de Google y Google Tag Manager?', 'La etiqueta de Google es un fragmento de código que envía datos a productos como GA4 y Google Ads. Tag Manager es la herramienta que gestiona esa etiqueta y todas las demás desde un panel.'],
  ['¿GTM sustituye a Google Analytics?', 'No. Tag Manager es la herramienta que instala y gestiona las etiquetas; Google Analytics 4 es la que recoge y analiza los datos. Lo habitual es usar los dos juntos.'],
  ['¿Ralentiza la web?', 'El contenedor en sí pesa poco. Lo que puede ralentizar es acumular muchas etiquetas de terceros: revisa y elimina las que ya no uses.'],
  ['¿Qué es el dataLayer?', 'Un objeto de JavaScript donde la web deja datos estructurados (por ejemplo, el importe de un pedido) para que GTM los lea de forma fiable sin depender del diseño de la página.'],
  ['¿Necesito etiquetado del lado del servidor?', 'No para empezar. El etiquetado en servidor mejora el control de los datos y la precisión, pero añade coste y mantenimiento; tiene sentido cuando la medición ya es crítica para el negocio.'],
]

export default function GoogleTagManager() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Google Tag Manager: qué es, para qué sirve y cómo configurarlo'} description={'Guía práctica de Google Tag Manager: contenedor, etiquetas, activadores, variables, dataLayer, GA4 y modo de consentimiento.'} path={'/guias/analitica-web/google-tag-manager/'} lang={'es'} image="guides/google-tag-manager" />
      <div className="container" style={{ maxWidth: 880 }}>
        <SideArt kind="signal" />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['/guias/', 'Guías'], ['', 'Google Tag Manager']]} />
        <article className="section" style={{ paddingTop: 24 }}>
          <h1>Google Tag Manager: qué es, para qué sirve y cómo configurarlo</h1>
          <GuideImage guide="google-tag-manager" lang="es" />
          <AnswerBox updated="diciembre de 2026">
            <p>
              Google Tag Manager (GTM) es una herramienta gratuita de Google para instalar y gestionar las etiquetas de
              medición y publicidad de una web desde un panel, sin editar el código cada vez. Se instala un contenedor una
              sola vez y, a partir de ahí, se añaden etiquetas, activadores y variables.
            </p>
          </AnswerBox>

          <h2>Las cuatro piezas de Google Tag Manager</h2>
          <div className="grid grid-2">
            {PARTS.map(([t, d]) => (
              <div key={t} className="card">
                <p className="title-md">{t}</p>
                <p className="small muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>

          <h2>Cómo configurar Google Tag Manager, paso a paso</h2>
          <ol>
            {STEPS.map((s) => <li key={s}>{s}</li>)}
          </ol>

          <p>
            ¿Prefieres que lo haga un especialista? El <Link href="/servicios/analitica-web-valencia/">servicio de implementación de Google Tag Manager</Link> cubre
            el contenedor, GA4, las conversiones de Google Ads y el modo de consentimiento.
          </p>

          <h2>Errores habituales con Google Tag Manager</h2>
          <ul>
            <li>Instalar GA4 dos veces (en el código y en GTM) y duplicar las visitas.</li>
            <li>Publicar sin probar en Vista previa.</li>
            <li>Disparar etiquetas antes de que el usuario dé su consentimiento.</li>
            <li>Medir clics en lugar de envíos reales de formulario.</li>
          </ul>

          <h2>Google Tag Manager: preguntas frecuentes</h2>
          <Faq items={FAQ} />

          <div className="card" style={{ marginTop: 32 }}>
            <p className="small muted" style={{ margin: 0 }}>
              ¿Llegaste desde un enlace antiguo? Esta guía sustituye a la página de la jornada «Análisis web 2016: no sin GTM»
              que se publicó en este dominio. Las próximas jornadas están en <Link href="/eventos/">eventos</Link>.
            </p>
          </div>
          <div style={{ marginTop: 32 }}><AuthorBox /></div>
                  <RelatedLinks
            title='Sigue leyendo'
            items={[['/servicios/analitica-web-valencia/', 'Servicio de analítica web', 'GA4, Tag Manager y conversiones medidas hasta tu CRM.'], ['/guias/analitica-web/ga4/', 'Configurar Google Analytics 4', 'Cuenta, propiedad, flujo de datos y eventos clave.'], ['/guias/publicidad/google-ads/', 'Google Ads para negocios de Valencia', 'Cómo empezar con campañas de búsqueda.'], ['/precios/precio-pagina-web-valencia/', 'Precios de SEO y de páginas web', 'SEO mensual desde 300 € y desarrollo desde 1.500 €.']]}
          />
        </article>
      </div>
    </main>
  )
}
