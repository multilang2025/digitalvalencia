import Link from 'next/link'
import { Breadcrumbs } from '../../components/ui'
import { hreflang } from '../../data/i18n'
import { OWNER, PRIVACY_UPDATED } from '../../data/legal'
import { pageMeta } from '../../data/seo'
import PageJsonLd from '../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/politica-de-privacidad/', languages: hreflang('/politica-de-privacidad/') },
  title: 'Política de privacidad',
  description: 'Quién trata tus datos en digitalvalencia.com, para qué, durante cuánto tiempo y cómo ejercer tus derechos.',
})

// Keep in step with what the site really collects. Today: analytics (with consent), emails people send us
// and the quote form (stored in Supabase, emailed with Resend, announced in Slack, spam-checked by Cloudflare Turnstile and,
// when configured, sent to the team by WhatsApp through Kapso). The newsletter is not live: update this page BEFORE it is.
export default function Privacidad() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 820 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/', 'Inicio'], ['', 'Política de privacidad']]} />
        <article className="section legal" style={{ paddingTop: 24 }}>
          <h1>Política de privacidad</h1>
          <p className="small muted">Última actualización: {PRIVACY_UPDATED}</p>

          <h2>Responsable del tratamiento</h2>
          <p>
            El responsable de los datos personales que se tratan en digitalvalencia.com es {OWNER.name} (NIF {OWNER.nif}),
            {' '}{OWNER.address}, que opera esta web bajo el nombre comercial {OWNER.tradeName}. Para cualquier cuestión sobre tus datos escríbenos a{' '}
            <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a> o llámanos al <a href={OWNER.phoneHref}>{OWNER.phone}</a>.
          </p>

          <h2>Qué datos tratamos y para qué</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Cuándo</th><th>Datos</th><th>Finalidad</th><th>Base legal</th></tr></thead>
              <tbody>
                <tr>
                  <td>Navegas por la web</td>
                  <td>Datos técnicos: dirección IP, navegador, páginas solicitadas</td>
                  <td>Servir la web y mantenerla segura</td>
                  <td>Interés legítimo</td>
                </tr>
                <tr>
                  <td>Aceptas el análisis de uso</td>
                  <td>Identificadores de Google Analytics y datos de uso de la web (Google Analytics y Ahrefs Web Analytics)</td>
                  <td>Estadísticas de uso para mejorar los contenidos</td>
                  <td>Consentimiento</td>
                </tr>
                <tr>
                  <td>Pides presupuesto o una auditoría con el formulario</td>
                  <td>Nombre, correo electrónico, empresa (opcional), servicio, presupuesto, plazo, mensaje (opcional) e idioma</td>
                  <td>Responder a tu solicitud y enviarte un presupuesto</td>
                  <td>Consentimiento</td>
                </tr>
                <tr>
                  <td>Nos escribes por correo, WhatsApp o teléfono</td>
                  <td>Nombre, datos de contacto y lo que nos cuentes</td>
                  <td>Responderte y atender tu petición</td>
                  <td>Tu solicitud y nuestro interés legítimo en responderla</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            No vendemos tus datos ni los usamos para tomar decisiones automatizadas que te afecten. El boletín
            aún no está activo: antes de que lo esté, actualizaremos esta política.
          </p>

          <h2>Con quién compartimos los datos</h2>
          <ul>
            <li><strong>Proveedor de alojamiento web</strong>, que guarda los registros técnicos del servidor como encargado del tratamiento.</li>
            <li><strong>Google</strong> (Google Analytics), solo si aceptas las cookies de análisis. Google puede tratar datos fuera del Espacio Económico Europeo con las garantías del Marco de Privacidad de Datos UE-EE. UU. y cláusulas contractuales tipo.</li>
            <li><strong>Ahrefs</strong> (Ahrefs Web Analytics, sin cookies), solo si aceptas el análisis de uso. Puede tratar datos fuera del Espacio Económico Europeo.</li>
            <li><strong>Supabase</strong>, donde guardamos las solicitudes del formulario de presupuesto, como encargado del tratamiento. Puede tratar datos fuera del Espacio Económico Europeo.</li>
            <li><strong>Resend</strong>, que envía por correo el aviso al equipo y la confirmación de tu solicitud, como encargado del tratamiento. Puede tratar datos fuera del Espacio Económico Europeo.</li>
            <li><strong>Slack</strong>, donde el equipo recibe el aviso de cada solicitud del formulario de presupuesto.</li>
            <li><strong>Cloudflare</strong> (Turnstile), que comprueba que el formulario lo envía una persona y no un programa automático. Puede tratar datos fuera del Espacio Económico Europeo.</li>
            <li><strong>Kapso y Meta</strong> (WhatsApp), que pueden transmitir al equipo las solicitudes del formulario de presupuesto por WhatsApp. Pueden tratar datos fuera del Espacio Económico Europeo.</li>
            <li>Administraciones y autoridades, cuando una ley nos obligue.</li>
          </ul>

          <h2>Cuánto tiempo los conservamos</h2>
          <ul>
            <li>Correos, peticiones y solicitudes de presupuesto: el tiempo necesario para atenderlas y, después, durante los plazos legales de reclamación.</li>
            <li>Datos de Google Analytics: 2 meses (conservación configurada en la propiedad de Google Analytics).</li>
            <li>Registros técnicos del servidor: el plazo de conservación del proveedor de alojamiento, solo para seguridad.</li>
          </ul>

          <h2>Tus derechos</h2>
          <p>
            Puedes pedir el acceso, la rectificación, la supresión, la limitación y la portabilidad de tus datos, y oponerte a su
            tratamiento, así como retirar tu consentimiento en cualquier momento, escribiendo a{' '}
            <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>. Te responderemos en un mes como máximo (prorrogable dos meses si
            la solicitud es compleja) y es gratuito. Si consideras que no tratamos bien tus datos, puedes reclamar ante la{' '}
            <a href="https://www.aepd.es/" target="_blank" rel="nofollow noopener">Agencia Española de Protección de Datos</a>.
          </p>

          <h2>Cookies</h2>
          <p>Qué cookies usamos y cómo cambiar tu elección: <Link href="/politica-de-cookies/">política de cookies</Link>.</p>
        </article>
      </div>
    </main>
  )
}
