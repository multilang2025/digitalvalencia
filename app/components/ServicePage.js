import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, Icon, JsonLd, RelatedLinks } from './ui'
import { SERVICES, WAY_OF_WORKING, bySlug } from '../data/services'
import { SERVICES_EN, WAY_OF_WORKING_EN, bySlugEn } from '../data/services-en'
import { hreflang } from '../data/i18n'
import { PAIN_ES } from '../data/pain-points'
import { PAIN_EN } from '../data/pain-points-en'
import Cta from './Cta'
import ServiceImage from './ServiceImage'
import PainPoints from './PainPoints'
import MergedContent from './MergedContent'

// Shape drawn under the pain-point heading on wide screens (VoidArt.js); 'signal' when a service is not listed.
const PAIN_ART = { 'seo-local-valencia': 'map', 'consultoria-marketing-digital-valencia': 'people', 'consultoria-transformacion-digital': 'people', 'redes-sociales-valencia': 'people', 'consultoria-ia-valencia': 'orbit', 'automatizacion-de-procesos': 'orbit', 'seo-para-ia-geo': 'orbit', 'seo-internacional': 'orbit', 'email-marketing-valencia': 'calendar', 'odoo-valencia': 'grants' }
import PageJsonLd from './PageJsonLd'
import { SITE, ORG_ID, cardUrl, pageMeta, fromOffer } from '../data/seo'
import { serviceFacts, tariffOf } from '../data/service-facts'
import { relatedServices, supportPages } from '../data/internal-links'
import Rich, { plain } from './Rich'
import { ClipboardCheck } from 'lucide-react'

// includes / how / get / faq follow the service name ("SEO local: qué incluye"), so each H2 makes sense on its own to readers and AI assistants.
const UI = {
  es: {
    home: 'Inicio', services: 'Servicios', crumbs: 'Migas de pan', includes: 'qué incluye el servicio', how: 'cómo es el proceso',
    get: 'qué recibes', cases: ['caso real', 'casos reales'], faq: 'preguntas frecuentes', related: 'Servicios relacionados',
    band: 'Empieza con una auditoría gratuita', bandText: 'Sin compromiso: 20 minutos para ver dónde están las mayores ganancias.',
    who: <>Dirige cada proyecto <Link href="/sobre-nosotros/">Mike Bastin</Link>, fundador de{' '}<a href="https://betranslated.es/" target="_blank" rel="noopener">BeTranslated</a>, con más de dos décadas en búsqueda multilingüe. Más información en{' '}<a href="https://mikebastin.com/" target="_blank" rel="noopener">mikebastin.com</a>.</>,
    quote: '/presupuesto/', base: '/servicios/', pricing: '/precios/precio-pagina-web-valencia/', homeHref: '/',
    partOf: 'Este servicio forma parte de Digital Valencia, la agencia SEO en Valencia.',
    more: 'Para saber más', pricingLabel: 'Precios de SEO y de páginas web', pricingDesc: 'SEO mensual desde 300 € y desarrollo a medida desde 1.500 €.', guidesLabel: 'Guías de marketing digital',
  },
  en: {
    home: 'Home', services: 'Services', crumbs: 'Breadcrumbs', includes: 'what the service includes', how: 'how the process works',
    get: 'what you get', cases: ['a real case', 'real cases'], faq: 'frequently asked questions', related: 'Related services',
    band: 'Start with a free audit', bandText: 'No commitment: 20 minutes to see where the biggest gains are.',
    who: <>Every project is led by <Link href="/en/about/">Mike Bastin</Link>, founder of{' '}<a href="https://betranslated.es/" target="_blank" rel="noopener">BeTranslated</a>, with more than two decades in multilingual search. More at{' '}<a href="https://mikebastin.com/" target="_blank" rel="noopener">mikebastin.com</a>.</>,
    quote: '/en/quote/', base: '/en/services/', pricing: '/en/pricing/website-cost-valencia/', homeHref: '/en/',
    partOf: 'This service is part of Digital Valencia, the SEO agency in Valencia.',
    more: 'Learn more', pricingLabel: 'SEO and website prices', pricingDesc: 'Monthly SEO from €300 and custom development from €1,500.', guidesLabel: 'Digital marketing guides',
  },
}

export function serviceMetadata(slug, lang = 'es') {
  const s = lang === 'en' ? bySlugEn(slug) : bySlug(slug)
  const esSlug = lang === 'en' ? s.es : s.slug
  return pageMeta({
    alternates: { canonical: `${UI[lang].base}${s.slug}/`, languages: hreflang(`/servicios/${esSlug}/`) },
    title: { absolute: s.title },
    description: s.description,
  })
}

export default function ServicePage({ slug, lang = 'es' }) {
  const en = lang === 'en'
  const u = UI[lang]
  const s = en ? bySlugEn(slug) : bySlug(slug)
  const WAY = s.way || (en ? WAY_OF_WORKING_EN : WAY_OF_WORKING)
  // Only cases that show this service, each with its own text (docs/12-editorial-style.md). None: the section is left out.
  const cases = s.cases || []
  const esKey = en ? s.es : s.slug
  const path = `${u.base}${s.slug}/`
  const facts = serviceFacts(esKey, lang)
  const tariff = tariffOf(esKey)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE}${path}#service`,
    name: s.h1,
    serviceType: s.short,
    description: facts.definition,
    url: SITE + path,
    image: cardUrl(path),
    areaServed: { '@type': 'City', name: 'Valencia', sameAs: 'https://www.wikidata.org/wiki/Q8818' },
    provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: 'Digital Valencia' },
    mainEntityOfPage: { '@id': `${SITE}${path}#webpage` },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: s.h1,
      itemListElement: s.includes.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description: plain(description) } })),
    },
    ...(tariff && { offers: fromOffer(tariff[0], u.pricing, tariff[1]) }),
  }
  const cta = `${u.quote}?${en ? 'service' : 'servicio'}=${/audit/i.test(s.ctaLabel) ? 'auditoria' : s.ctaService}`

  return (
    <main>
      <PageJsonLd meta={serviceMetadata(slug, lang)} />
      <JsonLd data={schema} />
      <div className="container">
        <Breadcrumbs path={path} label={u.crumbs} items={[[en ? '/en/' : '/', u.home], [u.base, u.services], ['', s.short]]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>{s.h1}</h1>
          <div className="service-hero">
            <div>
            <AnswerBox>
              {s.answer.map((p) => <p key={p}>{p}</p>)}
            </AnswerBox>
            <div className="row" style={{ marginTop: 24 }}>
              <Cta href={cta} icon={ClipboardCheck}>{s.ctaLabel}</Cta>
            </div>
            <p className="small muted" style={{ marginTop: 16 }}>
              {u.partOf.split(/(agencia SEO en Valencia|SEO agency in Valencia)/).map((t, i) =>
                /agencia SEO en Valencia|SEO agency in Valencia/.test(t) ? <Link key={i} href={u.homeHref}>{t}</Link> : t)}
            </p>
            </div>
            <ServiceImage service={esKey} lang={lang} />
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <h2>{s.short}: {facts.title}</h2>
          <div className="table-wrap facts">
            <table>
              <tbody>
                {facts.rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="source">{facts.updated}</p>
        </div>
      </section>

      <PainPoints data={(en ? PAIN_EN : PAIN_ES)[esKey]} art={PAIN_ART[esKey]} />

      <section className="section section-alt">
        <div className="container">
          <h2>{s.short}: {u.includes}</h2>
          <p className="muted" style={{ maxWidth: 720 }}><Rich text={s.forWho} /></p>
          <div className="grid grid-3">
            {s.includes.map(([t, d]) => (
              <div key={t} className="card brackets">
                <h3>{t}</h3>
                <p className="muted" style={{ margin: 0 }}><Rich text={d} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>{s.short}: {u.how}</h2>
            <ol className="timeline">
              {WAY.map(([icon, t, d]) => (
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
            <h2>{s.short}: {u.get}</h2>
            <ul className="check">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className="small muted" style={{ marginTop: 16 }}>{u.who}</p>
          </div>
        </div>
      </section>

      {cases.length > 0 && <section className="section section-alt">
        <div className="container">
          <h2>{s.short}: {u.cases[cases.length > 1 ? 1 : 0]}</h2>
          <div className="grid grid-2">
            {cases.map(([name, text]) => (
              <div key={name} className="card">
                <h3>{name}</h3>
                <p className="muted" style={{ margin: 0 }}><Rich text={text} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>}

      <MergedContent path={path} />

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>{s.short}: {u.faq}</h2>
            <Faq items={s.faq} />
          </div>
          <div className="stack">
            <h2>{u.related}</h2>
            {relatedServices(esKey, lang).map((x) => (
              <Link key={x.slug} href={`${u.base}${x.slug}/`} className="card card-link">
                <p className="title-md" style={{ margin: 0 }}>{x.short}</p>
                <p className="small muted" style={{ margin: 0 }}>{x.card}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks
            title={u.more}
            items={[
              ...(s.noPricing ? [] : [[u.pricing, u.pricingLabel, u.pricingDesc]]),
              ...supportPages(esKey, lang),
              [en ? '/en/guides/' : '/guias/', u.guidesLabel],
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band trace row between" style={{ gap: 24 }}>
            <div style={{ maxWidth: 640 }}>
              <h2>{u.band}</h2>
              <p style={{ margin: 0 }}>{u.bandText}</p>
            </div>
            <Cta href={cta} variant="outline">{s.ctaLabel}</Cta>
          </div>
        </div>
      </section>
    </main>
  )
}

export { SERVICES }
