import MergedContent from '../components/MergedContent'
import Link from 'next/link'
import Image from 'next/image'
import { SEO_FROM, eur } from '../data/pricing'
import { upcomingEvents } from '../data/events'
import { PILLARS, STEPS, RESOURCES } from '../data/home'
import { SERVICES } from '../data/services'
import { hreflang } from '../data/i18n'
import HeroArt from '../components/HeroArt'
import Cta from '../components/Cta'
import PainPoints from '../components/PainPoints'
import { PAIN_ES } from '../data/pain-points'
import { Faq } from '../components/ui'
import PillarArt from '../components/PillarArt'
import { ClipboardCheck, CalendarDays, Wallet, Store, Wrench, MousePointerClick, MapPin, Megaphone, Workflow, FileSearch, Map, Settings, LineChart, BookOpen, HandCoins, ArrowRight } from 'lucide-react'
import { HERO } from '../data/images'
import { pageMeta } from '../data/seo'
import PageJsonLd from '../components/PageJsonLd'

export const revalidate = 86400

export const metadata = pageMeta({
  title: { absolute: 'Agencia SEO en Valencia: auditoría gratis y SEO desde 300 €' },
  description:
    'Agencia SEO en Valencia: auditoría gratuita de 20 minutos, plan por escrito, SEO local, técnico y para IA, informe mensual y sin permanencia. Desde 300 €/mes.',
  alternates: { canonical: '/', languages: hreflang('/') },
})

const PILLAR_ICONS = { local: MapPin, marketing: Megaphone, transformacion: Workflow }
const STEP_ICONS = { auditoria: FileSearch, plan: Map, ejecucion: Settings, seguimiento: LineChart }
const RESOURCE_ICONS = { guias: BookOpen, ayudas: HandCoins }

const PROOF = [
  ['20 min', 'auditoría gratuita'],
  ['300 €', 'precio mensual de SEO, desde'],
  ['Sin', 'permanencia, mes a mes'],
  ['1 informe', 'mensual por escrito'],
]

const LENSES = [
  [Wallet, 'El balance', 'Qué cuesta, qué devuelve y cómo se mide en consultas y ventas.'],
  [Store, 'El negocio local', 'Cómo te buscan tus clientes en tu barrio y en Google Maps.'],
  [Wrench, 'La web por dentro', 'Velocidad, indexación y datos estructurados que aguantan.'],
  [MousePointerClick, 'La pantalla del cliente', 'Si la gente entiende la página y da el paso de contactarte.'],
]

const FAQ = [
  ['¿Qué es Digital Valencia?', 'Digital Valencia es una agencia SEO y de marketing digital con sede en Valencia (España). Trabaja con autónomos y pymes en SEO, SEO para IA, Google Ads, analítica web, diseño web y automatización. Cada proyecto lo dirige Mike Bastin, con más de 20 años en búsqueda, y Digital Valencia es un nombre comercial de BeTranslated SL.'],
  ['¿Cuánto cuesta una agencia SEO en Valencia?', 'El SEO mensual empieza desde 300 € al mes, con niveles de 600 € y 1.200 € al mes según el alcance. Se empieza con una auditoría gratuita de 20 minutos.'],
  ['¿Qué incluye el servicio de SEO mensual?', 'Un plan por escrito, SEO local, técnico y de contenidos, y un informe mensual con posiciones, respuestas de IA que te citan y consultas recibidas.'],
  ['¿El SEO mensual tiene permanencia?', 'No hay permanencia: cualquiera de las dos partes puede terminar el servicio avisando con tiempo.'],
  ['¿El servicio incluye SEO para ChatGPT y otras IA?', 'Sí. Tus páginas se preparan para que ChatGPT, Perplexity y los AI Overviews de Google te nombren, sin perder tus posiciones en el buscador.'],
]

export default function Home() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      {/* Hero */}
      <section className="home-hero">
        <Image src={HERO.src} blurDataURL={HERO.blurDataURL} alt="Ciutat de les Arts i les Ciències de Valencia al atardecer" fill preload fetchPriority="high" placeholder="blur" sizes="100vw" className="home-hero-photo" />
        <div className="home-hero-veil" aria-hidden="true" />
        <div className="container home-hero-grid">
          <div>
            <p className="status-line"><span className="status-dot" aria-hidden="true" />Auditoría gratuita, sin compromiso</p>
            <h1>
              <span className="h1-kicker">Agencia SEO en Valencia</span>{' '}
              Haz visible tu negocio en Valencia
            </h1>
            <p className="lead">
              ¿Tu web no te trae los clientes que esperas desde Google y desde las respuestas de IA? Con una agencia SEO en Valencia empiezas con una auditoría
              gratuita de 20 minutos, trabajas con un plan por escrito y recibes un informe mensual, sin permanencia, desde
              300 € al mes (<Link href="/servicios/seo-valencia/">ver el servicio de SEO</Link>).
            </p>
            <div className="row">
              <Cta href="/presupuesto/" icon={ClipboardCheck}>Auditoría gratuita</Cta>
              <Cta href="/servicios/" variant="outline" arrow>Ver servicios</Cta>
            </div>
          </div>
          <HeroArt label="Gráfico animado de posiciones y visitas en crecimiento" />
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

      {/* Customer pain points */}
      <PainPoints data={PAIN_ES.home} alt />

      {/* Services */}
      <section className="section home-grid-bg">
        <div className="container">
          <div className="pillars">
            <h2 className="pillars-title">Servicios SEO y de <span className="accent-text">marketing digital en Valencia</span></h2>
            {PILLARS.map((p) => {
              const Icon = PILLAR_ICONS[p.key]
              return (
                <Link key={p.key} href={p.href} className={`card card-link pillar pillar-${p.key}`}>
                  <div className="card-head"><Icon size={24} strokeWidth={1.75} aria-hidden="true" /><h3>{p.title}</h3></div>
                  <p className="muted">{p.text}</p>
                  <PillarArt kind={p.key} />
                  <span className="more">{p.link}<ArrowRight size={16} aria-hidden="true" /></span>
                </Link>
              )
            })}
          </div>
          <ul className="all-services" aria-label="Todos los servicios">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/servicios/${s.slug}/`} className="chip">{s.short}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Method */}
      <section className="section section-alt home-grid-bg">
        <div className="container">
          <h2>Cómo se trabaja tu SEO, paso a paso</h2>
          <ol className="steps">
            {STEPS.map((st) => {
              const Icon = STEP_ICONS[st.key]
              return (
                <li key={st.key} className="card step">
                  <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
                  <h3>{st.title}</h3>
                  <p className="muted">{st.text}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* Four lenses */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">El enfoque</p>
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
            Ver precios
          </Link>
        </div>
      </section>

      {/* Resources */}
      <section className="section home-grid-bg">
        <div className="container resources">
          <div>
            <h2>Guías y ayudas <span className="accent-text">para digitalizarte</span></h2>
            <div className="resource-list">
              {RESOURCES.map((r) => {
                const Icon = RESOURCE_ICONS[r.key]
                return (
                  <Link key={r.key} href={r.href} className="card card-link resource">
                    <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
                    <span><span className="title-md">{r.title}</span><span className="small muted">{r.text}</span></span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                )
              })}
            </div>
            {upcomingEvents().slice(0, 1).map((e) => (
              <p key={e.title} className="small muted resource-event">
                <CalendarDays size={16} aria-hidden="true" /> Próximo evento: <Link href={e.slug || '/eventos/'}>{e.title}</Link> ({e.when})
              </p>
            ))}
          </div>
          <div className="resources-photo">
            <Image src={HERO.src} blurDataURL={HERO.blurDataURL} alt="" fill loading="lazy" placeholder="blur" sizes="(max-width: 1023px) 100vw, 560px" />
          </div>
        </div>
      </section>

      <MergedContent path="/" />

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2>Agencia SEO en Valencia: preguntas frecuentes</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      {/* Contact */}
      <section className="home-contact">
        <Image src={HERO.src} blurDataURL={HERO.blurDataURL} alt="" fill loading="lazy" placeholder="blur" sizes="100vw" className="home-hero-photo" />
        <div className="home-hero-veil" aria-hidden="true" />
        <div className="container home-contact-grid">
          <h2>¿Hablamos de tu proyecto?</h2>
          <div className="card contact-panel">
            <p>Cuenta qué necesitas y recibe un presupuesto por escrito, sin permanencia.</p>
            <Cta href="/presupuesto/" className="btn-block">Pide presupuesto</Cta>
          </div>
        </div>
      </section>
    </main>
  )
}
