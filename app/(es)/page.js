import Link from 'next/link'
import Image from 'next/image'
import { WEB_PRICES, EVENTS, eur } from '../data/sample'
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
              <h2>Kit Digital en Valencia</h2>
              <p style={{ margin: 0 }}>Requisitos, importes por tamaño de empresa y cómo pedir la ayuda para digitalizar tu empresa.</p>
            </div>
            <Link href="/ecosistema/ayudas-subvenciones/kit-digital/" className="btn btn-outline">
              Ver la guía del Kit Digital
            </Link>
          </div>
        </div>
      </section>

      {/* Price table preview */}
      <section className="section section-alt">
        <div className="container">
          <h2>Precios 2027: página web en Valencia</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Tipo de web</th><th className="r">Desde</th><th className="r">Típico</th><th className="r">Hasta</th></tr>
              </thead>
              <tbody>
                {WEB_PRICES.map((p) => (
                  <tr key={p.type}>
                    <td>{p.type}</td>
                    <td className="r">{eur(p.from)}</td>
                    <td className="r"><strong>{eur(p.typical)}</strong></td>
                    <td className="r">{eur(p.to)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Datos de ejemplo: se sustituirán por nuestras tarifas «desde».</p>
          <Link href="/precios/precio-pagina-web-valencia/" className="btn btn-outline" style={{ marginTop: 16 }}>
            Ver la guía de precios completa
          </Link>
        </div>
      </section>

      {/* Events strip */}
      <section className="section section-alt">
        <div className="container">
          <div className="row between" style={{ marginBottom: 24 }}>
            <h2 style={{ margin: 0 }}>Próximos eventos</h2>
            <Cta href="/eventos/" variant="ghost" icon={CalendarDays}>Ver calendario</Cta>
          </div>
          <div className="grid grid-3">
            {EVENTS.slice(0, 3).map((e) => (
              <div key={e.title} className="card row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', gap: 16 }}>
                <div className="date-block" style={{ minWidth: 64 }}>
                  <div className="d num">{e.day}</div>
                  <div className="m">{e.month.slice(0, 3)}</div>
                </div>
                <div>
                  <p className="title-md">{e.title}</p>
                  <p className="small muted" style={{ margin: 0 }}>{e.venue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section">
        <div className="container">
          <div className="card grid grid-2" style={{ alignItems: 'center', padding: 32 }}>
            <div>
              <h2>El boletín digital de Valencia</h2>
              <p className="muted" style={{ margin: 0 }}>Precios, ayudas y eventos del mes, en un correo. Sin spam.</p>
            </div>
            <form className="row" style={{ flexWrap: 'nowrap' }}>
              <label htmlFor="nl" className="sr-only">Correo electrónico</label>
              <input id="nl" type="email" className="input" placeholder="tu@empresa.es" disabled />
              <button className="btn btn-primary" type="button" disabled title="Próximamente">Suscribirme</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
