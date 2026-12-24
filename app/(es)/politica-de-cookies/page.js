import Link from 'next/link'
import { Breadcrumbs } from '../../components/ui'
import { hreflang } from '../../data/i18n'
import { OWNER } from '../../data/legal'
import CookieSettings from './CookieSettings'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/politica-de-cookies/', languages: hreflang('/politica-de-cookies/') },
  title: 'Política de cookies',
  description: 'Qué cookies y almacenamiento del navegador usa digitalvalencia.com, para qué y cómo cambiar tu elección.',
})

// Must match what the site loads: app/ConsentBanner.js (cookie-consent), app/GoogleAnalytics.js (GA4, Consent Mode v2) and loadAhrefs in app/lib-consent.js (no cookies).
const ROWS = [
  ['cookie-consent, cookie-consent-at', 'Digital Valencia', 'Guarda tu elección en el aviso de cookies (almacenamiento local, no es una cookie).', 'Hasta 24 meses', 'Necesaria'],
  ['_ga, _ga_*', 'Google Analytics 4', 'Distingue visitantes para generar estadísticas de uso.', 'Hasta 2 años', 'Análisis, solo con consentimiento'],
]

export default function Cookies() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 820 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Política de cookies']]} />
        <article className="section legal" style={{ paddingTop: 24 }}>
          <h1>Política de cookies</h1>
          <p className="small muted">Última actualización: 24 de diciembre de 2026</p>

          <h2>Qué son las cookies</h2>
          <p>
            Las cookies son pequeños archivos que una web guarda en tu navegador. El almacenamiento local funciona de forma
            parecida. Esta política cubre los dos.
          </p>

          <h2>Qué usa esta web</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Nombre</th><th>Proveedor</th><th>Finalidad</th><th>Duración</th><th>Tipo</th></tr></thead>
              <tbody>
                {ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <code>{c}</code> : c}</td>)}</tr>)}
              </tbody>
            </table>
          </div>

          <h2>Análisis, solo si aceptas</h2>
          <p>
            Google Analytics y Ahrefs Web Analytics solo se cargan si aceptas en el aviso de cookies. Mientras no aceptes, no se
            descargan, no reciben datos de tu visita y no se instalan cookies de análisis. Ahrefs Web Analytics no usa cookies. Las fuentes tipográficas se sirven desde nuestro propio servidor, sin
            conexiones a terceros.
          </p>

          <h2>Cómo cambiar tu elección</h2>
          <p>Puedes cambiarla cuando quieras con este botón o con «Configurar cookies» al pie de cualquier página. Si rechazas, se borran las cookies de análisis. Volvemos a preguntarte como máximo a los 24 meses.</p>
          <CookieSettings />
          <p style={{ marginTop: 16 }}>
            También puedes borrar o bloquear las cookies desde la configuración de tu navegador.
          </p>

          <h2>Contacto</h2>
          <p>
            Para cualquier pregunta escribe a <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>. Cómo tratamos tus datos se
            explica en la <Link href="/politica-de-privacidad/">política de privacidad</Link>.
          </p>
        </article>
      </div>
    </main>
  )
}
