import Link from 'next/link'
import { hreflang } from '../../../data/i18n'
import Cta from '../../../components/Cta'
import { ClipboardCheck } from 'lucide-react'
import { Breadcrumbs, AnswerBox, Faq, ArticleJsonLd, RelatedLinks } from '../../../components/ui'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'
import { SideArt } from '../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/ecosistema/ayudas-subvenciones/', languages: hreflang('/ecosistema/ayudas-subvenciones/') },
  title: { absolute: 'Ayudas para digitalizar tu pyme en Valencia: estado actual' },
  description: 'Kit Digital (cerrado en octubre de 2025) e IVACE Digitaliza-CV: quién puede pedirlas, cuánto cubren, plazos de la última convocatoria y la siguiente.',
})

// Checked 2026-12-25 against the full DOGV call (2025_52080), the DOGV extension of 25 November 2026 and the Generalitat release of 4 December 2026. No open call is confirmed: the next one must be read on ivace.es.
const STATUS = [
  ['Kit Digital', 'Cerrado', 'Terminó el plazo de solicitud a finales de octubre de 2025.', '/ecosistema/ayudas-subvenciones/kit-digital/'],
  ['IVACE Digitaliza-CV', 'Última convocatoria cerrada', 'Solicitudes del 15 de enero al 3 de marzo de 2026, para pymes industriales y de servicios industriales de la Comunitat Valenciana.', ''],
]

const DETAILS = [
  ['Quién puede pedirla', 'Pymes con sede social y establecimiento de producción en la Comunitat Valenciana y al menos dos personas en plantilla, con actividad industrial o de servicios a la industria (CNAE 10 a 43 salvo promoción inmobiliaria, 49 a 52 y 72).', 'https://dogv.gva.es/datos/2025/12/26/pdf/2025_52080_es.pdf', 'DOGV, 26 de diciembre de 2025'],
  ['Cuánto cubre', 'Hasta el 45 % del coste elegible en pequeñas empresas y hasta el 35 % en medianas, con un máximo de 175.000 € por beneficiario y un presupuesto subvencionable a partir de 20.000 €.', 'https://dogv.gva.es/datos/2025/12/26/pdf/2025_52080_es.pdf', 'DOGV, 26 de diciembre de 2025'],
  ['Qué proyectos cubre', 'Inversiones en tecnologías de la información, comunicaciones y electrónica para implantar la Industria 4.0.', 'https://www.camaravalencia.com/wp-content/uploads/2023/04/AYUDAS-202425-54.pdf', 'Cámara de Comercio de València'],
  ['Plazo de ejecución', 'Del 1 de enero de 2025 al 31 de marzo de 2027, tras la ampliación publicada en noviembre de 2026. La justificación se presenta hasta el 4 de mayo de 2027.', 'https://dogv.gva.es/datos/2026/11/25/pdf/2026_36961_es.pdf', 'DOGV, 25 de noviembre de 2026'],
  ['Anticipo', 'La convocatoria permite pedir un anticipo de hasta el 75 % de la ayuda a microempresas y pequeñas empresas y de hasta el 50 % a las medianas, con una garantía del 25 % del importe anticipado.', 'https://dogv.gva.es/datos/2025/12/26/pdf/2025_52080_es.pdf', 'DOGV, 26 de diciembre de 2025'],
]

const FAQ = [
  ['¿Hay ahora mismo una ayuda abierta para digitalizar mi pyme?', 'En diciembre de 2026, ni el Kit Digital ni IVACE Digitaliza-CV admiten solicitudes. Red.es prepara un [Kit Digital II con 200 millones de euros previstos](https://sede.red.gob.es/RestExterno/rest/documentoservice/obtenerBinarioDocumento/MTk3OTA3MQ==), todavía sin convocatoria. Las nuevas líneas del IVACE se publican en ivace.es.'],
  ['¿Dónde se solicitan las ayudas a la digitalización en Valencia?', 'En la sede electrónica de la administración que convoca: el IVACE para las líneas de la Comunitat Valenciana y Red.es para las estatales. Las condiciones y los plazos están en las bases de cada convocatoria.'],
  ['¿Una agencia puede tramitar mi ayuda?', 'Puede acompañarte con la parte digital del proyecto. La solicitud la firma tu empresa con certificado digital en la sede electrónica de la administración convocante.'],
  ['¿Mi proyecto de SEO o de web encaja en IVACE Digitaliza-CV?', 'La línea se dirige a inversiones de digitalización industrial. Compara tu proyecto con las bases de la convocatoria antes de contar con la ayuda, y consulta al IVACE si tienes dudas.'],
  ['¿Cuántos proyectos financió la última convocatoria?', 'El Ivace+i concedió [7,1 millones de euros a 231 proyectos de digitalización de pymes](https://www.elperiodic.com/ivacei-concede-millones-euros-para-impulsar-digitalizacion-pymes-valencianas_1105975), entre 447 solicitudes, según la información publicada por elperiodic.com el 4 de diciembre de 2026.'],
]

export default function Ayudas() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Ayudas para digitalizar tu pyme en Valencia: estado actual'} description={'Estado actual del Kit Digital y de IVACE Digitaliza-CV: quién puede pedirlas, cuánto cubren y dónde consultar la siguiente convocatoria.'} path={'/ecosistema/ayudas-subvenciones/'} lang={'es'} />
      <div className="container" style={{ maxWidth: 960 }}>
        <SideArt kind="grants" col={960} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['/ecosistema/startups-valencia/', 'Ecosistema'], ['', 'Ayudas']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Ayudas para digitalizar tu pyme en Valencia: estado actual</h1>
          <AnswerBox updated="diciembre de 2026">
            <p>
              En diciembre de 2026 las dos ayudas principales están cerradas: el <Link href="/ecosistema/ayudas-subvenciones/kit-digital/">Kit Digital</Link> cerró en octubre de 2025 y
              la última convocatoria de <a href="https://www.ivace.es" rel="nofollow noopener" target="_blank">IVACE Digitaliza-CV</a> estuvo abierta del 15 de enero al 3 de marzo de 2026.
              Si tu empresa es industrial o de servicios industriales, prepara el proyecto ahora y revisa ivace.es para actuar en cuanto se publique la siguiente.
            </p>
          </AnswerBox>

          <h2>Estado de cada ayuda para digitalizar una pyme</h2>
          <div className="stack">
            {STATUS.map(([n, state, desc, href]) => (
              <div key={n} className="card">
                <span className="chip">{state}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{n}</p>
                <p className="small muted">{desc}</p>
                {href ? <Link href={href} className="small">Ver importes y proceso</Link> : null}
              </div>
            ))}
          </div>

          <h2>IVACE Digitaliza-CV: lo que dice la última convocatoria</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Tema</th><th>Condición</th><th>Fuente</th></tr></thead>
              <tbody>
                {DETAILS.map(([t, d, url, src]) => (
                  <tr key={t}><td><strong>{t}</strong></td><td>{d}</td><td className="small"><a href={url} rel="nofollow noopener" target="_blank">{src}</a></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Datos de la convocatoria cerrada en marzo de 2026. La siguiente puede cambiar importes, porcentajes y requisitos.</p>

          <h2>Qué puedes hacer mientras esperas la siguiente</h2>
          <div className="card stack">
            <p style={{ margin: 0 }}>
              Un proyecto con diagnóstico, objetivos y presupuesto ordenados llega a la convocatoria con ventaja. Parte de una auditoría gratuita de tu web y tu visibilidad, y revisa los{' '}
              <Link href="/precios/precio-pagina-web-valencia/">precios de SEO desde 300 € al mes</Link> para dimensionar la parte digital.
            </p>
            <Cta href="/presupuesto/?servicio=auditoria" icon={ClipboardCheck}>Auditoría gratuita</Cta>
          </div>

          <h2>Ayudas para digitalizar tu pyme: preguntas frecuentes</h2>
          <Faq items={FAQ} />
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Sigue leyendo' items={[['/guias/tramites/certificado-digital-valencia/', 'Certificado digital en Valencia', 'Cómo sacarlo para firmar tu solicitud.'], ['/ecosistema/ayudas-subvenciones/kit-digital/', 'Kit Digital: importes y estado actual', 'Qué fue el programa y cómo quedó.'], ['/ecosistema/aceleradoras/', 'Aceleradoras de startups en Valencia', 'Cómo elegir según tu fase.'], ['/precios/precio-pagina-web-valencia/', 'Precios de SEO y de páginas web', 'SEO mensual desde 300 €.'], ['/guias/', 'Guías de marketing digital', 'Analítica, publicidad y SEO paso a paso.']]} />
        </div>
      </section>
    </main>
  )
}
