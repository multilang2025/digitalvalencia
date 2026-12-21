import Link from 'next/link'
import Image from 'next/image'
import { SEO_FROM, eur } from '../data/pricing'
import { EVENTS } from '../data/events'
import { SERVICES } from '../data/services'
import { hreflang } from '../data/i18n'
import HeroBackdrop from '../components/HeroBackdrop'
import HeroArt from '../components/HeroArt'
import Cta from '../components/Cta'
import { Faq } from '../components/ui'
import ServiceIcon from '../components/ServiceIcon'
import { ClipboardCheck, CalendarDays, Wallet, Store, Wrench, MousePointerClick } from 'lucide-react'
import hero from '../../public/images/hero-ciutat-de-les-arts.jpg'

export const metadata = {
  title: { absolute: 'Agencia SEO en Valencia: auditoría gratis y SEO desde 300 €' },
  description:
    'Agencia SEO en Valencia: auditoría gratuita de 20 minutos, plan por escrito, SEO local, técnico y para IA, informe mensual y sin permanencia. Desde 300 €/mes.',
  alternates: { canonical: '/', languages: hreflang('/') },
}

const PROOF = [
  ['20 min', 'auditoría gratuita'],
  ['300 €', 'SEO desde, al mes'],
  ['30 días', 'de preaviso, sin permanencia'],
  ['1 informe', 'mensual por escrito'],
]

const LENSES = [
  [Wallet, 'El balance', 'Qué cuesta, qué devuelve y cómo se mide en consultas y ventas.'],
  [Store, 'El negocio local', 'Cómo te buscan tus clientes en tu barrio y en Google Maps.'],
  [Wrench, 'La web por dentro', 'Velocidad, indexación y datos estructurados que aguantan.'],
  [MousePointerClick, 'La pantalla del cliente', 'Si la gente entiende la página y da el paso de contactarte.'],
]

const FAQ = [
  ['¿Cuánto cuesta una agencia SEO en Valencia?', 'El SEO mensual empieza desde 300 € al mes, con niveles de 600 € y 1.200 € al mes según el alcance. Se empieza con una auditoría gratuita de 20 minutos.'],
  ['¿Qué incluye el servicio de SEO?', 'Un plan por escrito, SEO local, técnico y de contenidos, y un informe mensual con posiciones, respuestas de IA que te citan y consultas recibidas.'],
  ['¿Hay permanencia?', 'No hay permanencia: cualquiera de las dos partes puede terminar el servicio con 30 días de preaviso.'],
  ['¿Trabajáis también el SEO para IA?', 'Sí. Tus páginas se preparan para que ChatGPT, Perplexity y los AI Overviews de Google te nombren, sin perder tus posiciones en el buscador.'],
]

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="section hero">
        <HeroBackdrop />
        <div className="container hero-grid">
          <div>
            <p className="status-line"><span className="status-dot" aria-hidden="true" />Abiertos · auditoría gratuita esta semana</p>
            <p className="eyebrow">SEO y marketing digital · Valencia</p>
            <h1>Agencia SEO en Valencia</h1>
            <p className="lead">
              ¿Tu web no te trae los clientes que esperas desde Google y desde las respuestas de IA? Con una agencia SEO en Valencia
              empiezas con una auditoría gratuita de 20 minutos, trabajas con un plan por escrito y recibes un informe mensual,
              sin permanencia, desde 300 € al mes (<Link href="/servicios/seo-valencia/">ver el servicio de SEO</Link>).
            </p>
            <div className="row">
              <Cta href="/presupuesto/" icon={ClipboardCheck}>Pide una auditoría gratuita</Cta>
              <Cta href="/servicios/" variant="outline" arrow>Ver servicios</Cta>
            </div>
          </div>
          <div className="hero-img">
            <Image
              src={hero}
              alt="Ciutat de les Arts i les Ciències de Valencia al atardecer"
              priority
              placeholder="blur"
              sizes="(max-width: 1023px) 100vw, 600px"
            />
            <HeroArt label="Gráfico animado de posiciones y visitas en crecimiento" />
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section className="section proof-section" aria-label="Cómo trabajamos, en cifras">
        <div className="container">
          <dl className="proof">
            {PROOF.map(([n, l]) => (
              <div key={l} className="proof-item"><dt className="num">{n}</dt><dd>{l}</dd></div>
            ))}
          </dl>
          <p className="geo mono" aria-hidden="true">39.47°N 0.38°W · VALÈNCIA</p>
        </div>
      </section>

      {/* Services */}
      <section className="section section-alt">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Servicios SEO y de marketing digital en Valencia</h2>
            <Cta href="/servicios/" variant="ghost">Ver todos los servicios</Cta>
          </div>
          <div className="grid grid-3">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/servicios/${s.slug}/`} className="card card-link">
                <div className="card-head">
                  <ServiceIcon slug={s.slug} />
                  <h3>{s.short}</h3>
                </div>
                <p className="muted" style={{ margin: 0 }}>{s.card}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Four lenses */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">Cómo pensamos</p>
          <h2>Cuatro miradas a tu web, <em className="accent-em">un solo plan</em></h2>
          <div className="grid lenses">
            {LENSES.map(([Icon, t, d]) => (
              <div key={t} className="card lens">
                <div className="card-head"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /><h3>{t}</h3></div>
                <p className="muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="section">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Guías para decidir mejor</h2>
            <Cta href="/guias/" variant="ghost">Ver todas las guías</Cta>
          </div>
          <div className="grid grid-3">
            <Link href="/guias/analitica-web/google-tag-manager/" className="card card-link"><p className="title-md" style={{ margin: 0 }}>Google Tag Manager</p><p className="small muted" style={{ margin: '4px 0 0' }}>Qué es y cómo configurarlo.</p></Link>
            <Link href="/guias/publicidad/google-ads/" className="card card-link"><p className="title-md" style={{ margin: 0 }}>Google Ads para tu negocio</p><p className="small muted" style={{ margin: '4px 0 0' }}>Tipos de campaña y por dónde empezar.</p></Link>
            <Link href="/ecosistema/ayudas-subvenciones/kit-digital/" className="card card-link"><p className="title-md" style={{ margin: 0 }}>Kit Digital</p><p className="small muted" style={{ margin: '4px 0 0' }}>Importes y estado actual del programa.</p></Link>
          </div>
        </div>
      </section>

      {/* Kit Digital banner */}
      <section className="section">
        <div className="container">
          <div className="band row between" style={{ gap: 24 }}>
            <div style={{ maxWidth: 640 }}>
              <p className="eyebrow" style={{ color: 'var(--on-primary)', opacity: 0.8 }}>Ayudas</p>
              <h2>Kit Digital: estado actual e importes</h2>
              <p style={{ margin: 0 }}>El Kit Digital cerró sus solicitudes en octubre de 2025. Consulta los importes por tamaño de empresa y qué hacer ahora.</p>
            </div>
            <Link href="/ecosistema/ayudas-subvenciones/kit-digital/" className="btn btn-outline">
              Ver la guía del Kit Digital
            </Link>
          </div>
        </div>
      </section>

      {/* Prices */}
      <section className="section section-alt">
        <div className="container">
          <h2>Precios de SEO: desde {eur(SEO_FROM[0])} al mes</h2>
          <div className="grid grid-3">
            {SEO_FROM.map((n) => (
              <div key={n} className="card">
                <p className="title-md">Desde</p>
                <p className="num" style={{ fontSize: 32, lineHeight: '38px', fontWeight: 700, margin: '0 0 8px' }}>{eur(n)}<span className="small muted"> /mes</span></p>
                <p className="small muted" style={{ margin: 0 }}>Plan por escrito, informe mensual y sin permanencia.</p>
              </div>
            ))}
          </div>
          <Link href="/precios/precio-pagina-web-valencia/" className="btn btn-outline" style={{ marginTop: 24 }}>
            Ver precios de SEO y de páginas web
          </Link>
        </div>
      </section>

      {/* Events strip */}
      <section className="section">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Próximo evento digital</h2>
            <Cta href="/eventos/" variant="ghost" icon={CalendarDays}>Ver eventos</Cta>
          </div>
          {EVENTS.slice(0, 1).map((e) => (
            <Link key={e.title} href={e.slug} className="card card-link event">
              <div className="date-block">
                <div className="d num">{e.day}</div>
                <div className="m">{e.month.slice(0, 3)}</div>
              </div>
              <div>
                <p className="title-md">{e.title}</p>
                <p className="small muted" style={{ margin: 0 }}>{e.venue} · hasta el {e.until}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* FAQ */}
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2>Agencia SEO en Valencia: preguntas frecuentes</h2>
          <Faq items={FAQ} />
        </div>
      </section>
    </main>
  )
}
