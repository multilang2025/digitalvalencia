import Link from 'next/link'
import { Breadcrumbs } from '../../components/ui'
import { hreflang } from '../../data/i18n'
import { OWNER, LEGAL_UPDATED } from '../../data/legal'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/aviso-legal/', languages: hreflang('/aviso-legal/') },
  title: 'Aviso legal',
  description: 'Titular, condiciones de uso, propiedad intelectual y responsabilidad de digitalvalencia.com, proyecto del grupo BeTranslated.',
})

export default function AvisoLegal() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 820 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Aviso legal']]} />
        <article className="section legal" style={{ paddingTop: 24 }}>
          <h1>Aviso legal</h1>
          <p className="small muted">Última actualización: {LEGAL_UPDATED}</p>

          <h2>Quién es el titular de esta web</h2>
          <p>
            En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE),
            te informamos de que digitalvalencia.com es un sitio web que opera bajo el nombre comercial {OWNER.tradeName}, perteneciente al <a href={OWNER.groupUrl} target="_blank" rel="noopener">{OWNER.group}</a>. Su titular es:
          </p>
          <ul>
            <li><strong>Titular:</strong> {OWNER.name} (nombre comercial: {OWNER.tradeName})</li>
            <li><strong>NIF/CIF:</strong> {OWNER.nif}</li>
            <li><strong>Domicilio:</strong> {OWNER.address}</li>
            <li><strong>Correo electrónico:</strong> <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a></li>
            <li><strong>Teléfono:</strong> <a href={OWNER.phoneHref}>{OWNER.phone}</a></li>
          </ul>

          <h2>Qué es Digital Valencia</h2>
          <p>
            Digital Valencia es el nombre comercial con el que BeTranslated SL ayuda a las empresas de Valencia en su transformación digital
            y ofrece servicios de SEO y marketing digital. Publicamos además guías, datos de precios y una agenda de eventos.
          </p>

          <h2>Condiciones de uso</h2>
          <p>
            Al navegar por esta web aceptas usarla de forma lícita y de buena fe. No está permitido usarla para dañar el sitio,
            a otras personas usuarias o a terceros, ni para enviar contenidos ilícitos, publicidad no solicitada o código malicioso.
          </p>

          <h2>Contenidos y exactitud de la información</h2>
          <p>
            Revisamos los datos que publicamos y citamos su fuente y fecha. Aun así, precios, ayudas, plazos y fechas de eventos
            cambian: antes de tomar una decisión, compruébalos en la fuente oficial que enlazamos. Los contenidos de esta web son
            informativos y no constituyen asesoramiento legal, fiscal ni profesional.
          </p>
          <p>
            La agenda recoge información pública de los organizadores. Su inclusión no implica recomendación ni garantía.
            Si eres responsable de un evento y quieres corregirlo o retirarlo, escríbenos a <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>.
          </p>

          <h2>Enlaces a otras webs</h2>
          <p>
            Enlazamos a webs de terceros (administraciones, empresas, organizadores de eventos) para que puedas consultar la
            fuente. No controlamos ni respondemos de sus contenidos, y retiraremos cualquier enlace en cuanto sepamos que lleva a
            contenido ilícito.
          </p>

          <h2>Propiedad intelectual</h2>
          <p>
            Los textos, el diseño, los datos elaborados por nosotros y el código de esta web pertenecen a {OWNER.name} o se usan
            con permiso. Puedes citar fragmentos breves enlazando a la página de origen. Las marcas, logotipos y nombres de otras
            empresas pertenecen a sus titulares.
          </p>

          <h2>Datos personales y cookies</h2>
          <p>
            Cómo tratamos tus datos se explica en la <Link href="/politica-de-privacidad/">política de privacidad</Link>, y qué
            cookies usamos, en la <Link href="/politica-de-cookies/">política de cookies</Link>.
          </p>

          <h2>Ley aplicable</h2>
          <p>
            Este aviso legal se rige por la legislación española. Para cualquier conflicto, y salvo que la ley disponga otra cosa
            para las personas consumidoras, las partes se someten a los juzgados y tribunales de Valencia.
          </p>
        </article>
      </div>
    </main>
  )
}
