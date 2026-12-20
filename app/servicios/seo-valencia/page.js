import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, AuthorBox } from '../../components/ui'
import { SEO_PRICES } from '../../data/sample'

export const metadata = {
  alternates: { canonical: '/servicios/seo-valencia/' },
  title: { absolute: 'Agencia SEO en Valencia: servicios y precios' },
  description: 'Servicio de SEO para empresas de Valencia: auditoría gratuita, SEO local, técnico y de contenidos. Cuánto cuesta y cómo trabajamos.',
}

const CHECKLIST = [
  'Te enseña casos con datos de Search Console, no solo capturas de rankings.',
  'Explica qué hará el primer trimestre: auditoría, técnico, contenidos y enlaces.',
  'No promete “primera posición garantizada” ni plazos cerrados.',
  'Te deja la propiedad de la web, Search Console y Analytics a tu nombre.',
  'Informe mensual con tráfico orgánico, conversiones y trabajo hecho.',
  'Permanencia razonable (3–6 meses) y salida clara.',
]

const FAQ = [
  ['¿Cuánto tarda el SEO en dar resultados?', 'Habitualmente entre 3 y 6 meses para ver tendencia, según competencia y estado de la web.'],
  ['¿Es mejor una agencia o un freelance?', 'Depende del volumen: un freelance suele bastar para SEO local; una agencia cubre mejor técnico + contenidos + enlaces a la vez.'],
  ['¿Qué incluye el SEO local?', 'Ficha de Google Business Profile, reseñas, citaciones locales y páginas por servicio y zona.'],
  ['¿Puedo pagar el SEO con el Kit Digital?', 'El Kit Digital incluye categorías de posicionamiento básico en internet; consulta la guía del Kit Digital para requisitos actualizados.'],
]

export default function SeoValencia() {
  return (
    <main>
      <div className="container">
        <Breadcrumbs items={[['/', 'Inicio'], ['', 'Servicios'], ['', 'SEO en Valencia']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Agencia SEO en Valencia: servicio, precios y primer paso</h1>
          <AnswerBox updated="diciembre 2026">
            <p>
              Una agencia SEO en Valencia cobra normalmente entre 300 € y 1.500 € al mes; la mayoría de pymes paga
              entre 600 € y 900 €. Empezamos con una auditoría gratuita y un plan para el primer trimestre, con
              datos reales de tu web.
            </p>
          </AnswerBox>

          <div className="grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
            <div>
              <h2>Datos clave</h2>
              <div className="table-wrap">
                <table>
                  <tbody>
                    {SEO_PRICES.map((r) => (
                      <tr key={r.label}><td>{r.label}</td><td className="r"><strong>{r.value}</strong></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="source">Datos de ejemplo: se sustituirán por nuestras tarifas «desde».</p>
            </div>
            <div>
              <h2>Qué debe incluir un buen servicio de SEO</h2>
              <ul className="check">{CHECKLIST.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <h2>Empieza con una auditoría gratuita</h2>
          <p className="muted" style={{ maxWidth: 640 }}>
            Revisamos tu web, tu visibilidad en Google y en asistentes de IA, y te decimos qué corregir primero.
          </p>
          <Link href="/presupuesto/?servicio=seo" className="btn btn-accent">Pedir la auditoría</Link>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>Preguntas frecuentes</h2>
            <Faq items={FAQ} />
          </div>
          <div className="stack">
            <AuthorBox />
            <div className="card">
              <p className="title-md">Fuentes</p>
              <ul className="small muted" style={{ paddingLeft: 18, margin: 0 }}>
                <li>Google Search Central: guía de SEO para principiantes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky-cta">
        <Link href="/presupuesto/?servicio=seo" className="btn btn-accent">Pide tu auditoría gratuita</Link>
      </div>
    </main>
  )
}
