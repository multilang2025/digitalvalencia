import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, Icon, ArticleJsonLd, RelatedLinks } from '../../../../components/ui'
import Cta from '../../../../components/Cta'
import { ClipboardCheck } from 'lucide-react'
import { hreflang } from '../../../../data/i18n'
import { pageMeta } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'
import { HeadArt, BlockArt } from '../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/ecosistema/ayudas-subvenciones/kit-digital/', languages: hreflang('/ecosistema/ayudas-subvenciones/kit-digital/') },
  title: { absolute: 'Kit Digital en Valencia: estado actual e importes' },
  description: 'El Kit Digital ya no se puede solicitar en Valencia: el plazo cerró en octubre de 2025. Importes del bono digital, cómo funcionaba y qué hacer ahora.',
})

// Figures and status checked 2026-12-20 against the official sources linked in each row (BOE, digital.gob.es, espanadigital.gob.es).
const AMOUNTS = [
  { seg: 'Segmento III', size: '0 a menos de 3 empleados', amount: '3.000 €', url: 'https://www.boe.es/boe/dias/2024/05/11/pdfs/BOE-A-2024-9523.pdf', src: 'BOE, mayo de 2024 (subida de 2.000 a 3.000 €)' },
  { seg: 'Segmento II', size: '3 a menos de 10 empleados', amount: '6.000 €', url: 'https://www.boe.es/boe/dias/2024/05/11/pdfs/BOE-A-2024-9523.pdf', src: 'BOE, mayo de 2024' },
  { seg: 'Segmento I', size: '10 a menos de 50 empleados', amount: '12.000 €', url: 'https://www.boe.es/boe/dias/2022/02/26/pdfs/BOE-B-2022-6065.pdf', src: 'BOE, convocatoria de 2022' },
  { seg: 'Segmento IV', size: '50 a menos de 100 empleados', amount: '25.000 €', url: 'https://digital.gob.es/content/dam/portal-mtdfp/comunicacion/comunicacion_ministro/2024/12/2024-12-09/NdPkitdigitalmedianas.pdf', src: 'Ministerio para la Transformación Digital, diciembre de 2024' },
  { seg: 'Segmento V', size: '100 a menos de 250 empleados', amount: '29.000 €', url: 'https://digital.gob.es/content/dam/portal-mtdfp/comunicacion/comunicacion_ministro/2024/12/2024-12-09/NdPkitdigitalmedianas.pdf', src: 'Ministerio para la Transformación Digital, diciembre de 2024' },
]

const STEPS = [
  ['user', 'Registro en Acelera pyme', 'La empresa creaba su cuenta y completaba el test de diagnóstico digital.'],
  ['doc', 'Solicitud del bono digital', 'Se presentaba la solicitud en la sede electrónica de Red.es con certificado digital.'],
  ['search', 'Elección del agente digitalizador', 'La empresa escogía un agente adherido y las soluciones que encajaban con su negocio.'],
  ['send', 'Acuerdo de prestación', 'El agente presentaba el acuerdo de prestación de soluciones y Red.es lo validaba.'],
  ['check', 'Implantación y justificación', 'El agente implantaba la solución y justificaba la ayuda.'],
]

const FAQ = [
  ['¿El Kit Digital sigue abierto?', 'No. A finales de octubre de 2025 terminó el plazo de las dos últimas convocatorias abiertas, y con ello el periodo de solicitudes del programa. Quien ya tiene un bono concedido debe seguir las condiciones de su resolución en acelerapyme.gob.es.'],
  ['¿Puedo solicitar el Kit Digital en Valencia, Castellón o Alicante?', 'Ya no. Era un programa estatal de Red.es con las mismas bases en toda España, así que el cierre de octubre de 2025 vale también para la Comunitat Valenciana.'],
  ['¿Puedo conseguir un ordenador con el Kit Digital?', 'Ya no. La categoría «Puesto de trabajo seguro» incluía un portátil o un equipo de sobremesa con monitor para empresas de menos de 3 empleados, según Red.es, y se cerró con el resto del programa.'],
  ['¿Necesito un agente digitalizador en Valencia?', 'Solo si ya tienes un bono concedido: en ese caso debe ser un agente adherido, y el catálogo oficial está en acelerapyme.gob.es. Para un proyecto nuevo, sin bono, puedes trabajar con cualquier proveedor.'],
  ['¿Cuánto daba el Kit Digital?', 'Entre 3.000 € y 29.000 € de bono digital, según el número de empleados de la empresa. La tabla de esta página recoge el importe de cada segmento.'],
  ['¿Qué soluciones cubría?', 'Entre otras: sitio web y presencia básica en internet, comercio electrónico y gestión de redes sociales.'],
  ['¿Habrá una ayuda parecida?', 'Sí, está en preparación. Red.es ha anunciado el [Kit Digital II, con una dotación inicial prevista de 200 millones de euros](https://sede.red.gob.es/RestExterno/rest/documentoservice/obtenerBinarioDocumento/MTk3OTA3MQ==), y recoge propuestas sobre sus soluciones hasta el 1 de febrero de 2027. Ese documento es una consulta: la convocatoria y sus plazos se publicarán aparte, en la sede de Red.es.'],
]

export default function KitDigital() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Kit Digital en Valencia: estado actual e importes por segmento'} description={'El Kit Digital cerró el plazo de solicitud en octubre de 2025. Importes del bono digital por tamaño de empresa y qué hacer ahora.'} path={'/ecosistema/ayudas-subvenciones/kit-digital/'} lang={'es'} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Ecosistema'], ['/ecosistema/ayudas-subvenciones/', 'Ayudas'], ['', 'Kit Digital']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <div className="head-row"><h1>Kit Digital en Valencia: estado actual e importes por segmento</h1><HeadArt kind="grants" /></div>
          <AnswerBox updated="diciembre de 2026">
            <p>
              El Kit Digital cerró su periodo de solicitudes: a finales de octubre de 2025 terminó el plazo de las dos últimas
              convocatorias (<a href="https://espanadigital.gob.es/lineas-de-actuacion/programa-kit-digital" rel="nofollow noopener" target="_blank">España Digital</a>). Fue una ayuda pública de Red.es que daba a
              pymes y autónomos un bono digital de entre 3.000 € y 29.000 €, según el número de empleados, para contratar
              soluciones digitales con un agente digitalizador adherido.
            </p>
          </AnswerBox>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <h2>Importes del Kit Digital por tamaño de empresa</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Segmento</th><th>Tamaño</th><th className="r">Bono digital</th><th>Fuente</th></tr></thead>
              <tbody>
                {AMOUNTS.map((a) => (
                  <tr key={a.seg}>
                    <td><strong>{a.seg}</strong></td>
                    <td>{a.size}</td>
                    <td className="r"><strong>{a.amount}</strong></td>
                    <td className="small"><a href={a.url} rel="nofollow noopener" target="_blank">{a.src}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Importes máximos del bono. Cada convocatoria fijaba además los máximos por categoría de solución.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Cómo se pedía el Kit Digital, paso a paso</h2>
            <ol className="timeline">
              {STEPS.map(([icon, t, d]) => (
                <li key={t}>
                  <span className="ico"><Icon name={icon} /></span>
                  <div>
                    <p className="title-md">{t}</p>
                    <p className="small muted" style={{ margin: 0 }}>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>¿Quieres digitalizar tu empresa?</h2>
            <div className="card stack">
              <p style={{ margin: 0 }}>
                ¿No sabes qué soluciones digitales te convienen (web, SEO, publicidad, analítica) ni cómo ponerlas en marcha? Aunque no haya bono, puedes avanzar con un <Link href="/servicios/consultoria-transformacion-digital/">plan de digitalización para tu pyme</Link>. Empiezas con una auditoría gratuita y tienes <Link href="/precios/precio-pagina-web-valencia/">precios desde 300 € al mes</Link>.
              </p>
              <Cta href="/presupuesto/?servicio=auditoria" icon={ClipboardCheck}>Auditoría gratuita</Cta>
            </div>
            <BlockArt kind="signal" />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2>Kit Digital: preguntas frecuentes</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Sigue leyendo' items={[['/precios/precio-pagina-web-valencia/', 'Precios de SEO y de páginas web', 'SEO mensual desde 300 € y desarrollo desde 1.500 €.'], ['/servicios/', 'Servicios de marketing digital', 'SEO, SEO para IA, Google Ads y analítica.'], ['/guias/', 'Guías de marketing digital', 'Analítica, publicidad y SEO paso a paso.'], ['/ecosistema/ayudas-subvenciones/', 'Ayudas para digitalizar tu pyme', 'Estado actual de Kit Digital e IVACE Digitaliza.']]} />
        </div>
      </section>
    </main>
  )
}
