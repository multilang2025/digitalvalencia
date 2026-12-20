import Link from 'next/link'
import Image from 'next/image'
import { SEO_FROM, eur } from '../data/pricing'
import { EVENTS } from '../data/events'
import { SERVICES } from '../data/services'
import { hreflang } from '../data/i18n'
import HeroBackdrop from '../components/HeroBackdrop'
import HeroArt from '../components/HeroArt'
import Cta from '../components/Cta'
import ServiceIcon from '../components/ServiceIcon'
import { ClipboardCheck, CalendarDays } from 'lucide-react'
import hero from '../../public/images/hero-ciutat-de-les-arts.jpg'

export const metadata = {
  title: { absolute: 'Digital Valencia: agencia de marketing digital y SEO en Valencia' },
  alternates: { canonical: '/', languages: hreflang('/') },
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="section hero">
        <HeroBackdrop />
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Agencia de marketing digital · Valencia</p>
            <h1>Transformación digital y SEO para empresas de Valencia</h1>
            <p className="lead">
              Te ayudamos a conseguir más clientes online: web, SEO, publicidad y analítica, con un plan claro y
              resultados que se miden.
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

      {/* Services */}
      <section className="section section-alt">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Nuestros servicios</h2>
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

    </main>
  )
}
