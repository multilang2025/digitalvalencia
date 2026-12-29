import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, ArticleJsonLd, RelatedLinks } from '../../../../components/ui'
import { hreflang } from '../../../../data/i18n'
import { pageMeta } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'
import { SideArt } from '../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/en/ecosystem/startups-valencia/', languages: hreflang('/ecosistema/startups-valencia/') },
  title: { absolute: 'Startups in Valencia: accelerators, spaces and events' },
  description: "Map of Valencia's startup ecosystem: Startup Valencia, Lanzadera, Mission (formerly Demium), Las Naves, Marina de Empresas and the main events.",
})

// One-line descriptions, checked 2026-12-20 against El Referente, Valencia Plaza, Emprendedores and the Ayuntamiento de Valencia / Las Naves pages.
const ORGS = [
  ['Startup Valencia', 'Association', 'Association that drives the tech entrepreneurial ecosystem of the Valencian Community and organises Valencia Digital Summit.', 'https://startupvalencia.org/'],
  ['Lanzadera', 'Accelerator', 'Business accelerator backed by Juan Roig, part of Marina de Empresas.', 'https://lanzadera.es/'],
  ['Mission (formerly Demium)', 'Venture capital', 'Started in Valencia in 2013 as the incubator Demium and has operated since January 2026 as Mission, an early-stage venture capital firm.', 'https://www.demium.com/'],
  ['Las Naves', 'Innovation centre', 'Public body under Valencia City Council that promotes urban innovation, now presented within València Innovation Capital.', 'https://valenciainnovationcapital.com/'],
  ['Marina de Empresas', 'Entrepreneurship hub', "Entrepreneurship hub in Valencia's port that brings together Lanzadera, the EDEM business school and the Angels investment company.", 'https://marinadeempresas.es/'],
]

const FAQ = [
  ['Where do I start if I have an idea?', 'Validate the problem with real customers first. Then review accelerator calls and public entrepreneurship support programmes; many are free.'],
  ['What digital grants are there for new companies?', 'Besides accelerator programmes, Kit Digital funded digital solutions for SMEs and self-employed people, but its application period ended in October 2025. The guide explains it.'],
  ['Where can I find events for entrepreneurs?', 'The events calendar lists digital events in Valencia with a confirmed date.'],
]

export default function StartupsValenciaEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Startup ecosystem in Valencia: accelerators, spaces and events'} description={'Map of the Valencia startup ecosystem: Startup Valencia, Lanzadera, Mission (formerly Demium), Las Naves and Marina de Empresas.'} path={'/en/ecosystem/startups-valencia/'} lang={'en'} />
      <div className="container" style={{ maxWidth: 960 }}>
        <SideArt kind="orbit" col={960} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Ecosystem'], ['', 'Startups in Valencia']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Startup ecosystem in Valencia: accelerators, spaces and events</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              The Valencian Community has <a href="https://startupvalencia.org/startup-investment-valencia-2026/" rel="nofollow noopener" target="_blank">1,852 startups and 23,250 jobs</a>, according
              to the 2026 Startup Observatory. In Valencia you will find private accelerators, public innovation centres and
              annual events. Here is a map of the main players and how to approach each one.
            </p>
          </AnswerBox>

          <h2>Main players in the Valencia startup ecosystem</h2>
          <div className="stack">
            {ORGS.map(([name, type, desc, url]) => (
              <div key={name} className="card">
                <span className="chip">{type}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{name}</p>
                <p className="small muted">{desc}</p>
                <a href={url} rel="nofollow noopener" target="_blank" className="small">Official website</a>
              </div>
            ))}
          </div>
          <p className="source">Descriptions checked against business press and public sources; each organisation publishes the details of its programmes on its own website.</p>

          <h2>Startups in Valencia: frequently asked questions</h2>
          <Faq items={FAQ} />
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Keep reading' items={[['/en/services/seo-valencia/', 'SEO service in Valencia', 'Online visibility for your company.'], ['/en/ecosystem/accelerators/', 'Startup accelerators in Valencia', 'How to choose by stage.'], ['/en/ecosystem/grants/', 'Grants to digitalise your SME', 'Kit Digital and IVACE Digitaliza.'], ['/en/events/valencia-digital-summit/', 'Valencia Digital Summit 2027', '20 and 21 October 2027.'], ['/en/events/', 'Digital events in Valencia', 'Dates confirmed by the organiser.'], ['/en/services/branding-valencia/', 'Branding for your startup', 'Positioning, message and visual identity.']]} />
        </div>
      </section>
    </main>
  )
}
