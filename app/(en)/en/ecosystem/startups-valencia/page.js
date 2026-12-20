import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq } from '../../../../components/ui'
import { hreflang } from '../../../../data/i18n'

export const metadata = {
  alternates: { canonical: '/en/ecosystem/startups-valencia/', languages: hreflang('/ecosistema/startups-valencia/') },
  title: { absolute: 'Startups in Valencia: accelerators, spaces and events' },
  description: "Map of Valencia's startup ecosystem: Startup Valencia, Lanzadera, Demium, Las Naves, Marina de Empresas and the main events.",
}

// One-line descriptions, checked 2026-12-20 against El Referente, Valencia Plaza, Emprendedores and the Ayuntamiento de Valencia / Las Naves pages.
const ORGS = [
  ['Startup Valencia', 'Association', 'Association that drives the tech entrepreneurial ecosystem of the Valencian Community and organises Valencia Digital Summit.', 'https://startupvalencia.org/'],
  ['Lanzadera', 'Accelerator', 'Business accelerator backed by Juan Roig, part of Marina de Empresas.', 'https://lanzadera.es/'],
  ['Demium', 'Incubator', 'Valencian startup incubator, created in 2013.', 'https://www.demium.com/'],
  ['Las Naves', 'Innovation centre', 'Public body that depends on Valencia City Council and promotes urban innovation.', 'https://www.lasnaves.com/'],
  ['Marina de Empresas', 'Entrepreneurship hub', "Entrepreneurship hub in Valencia's port that brings together Lanzadera, the EDEM business school and the Angels investment company.", 'https://marinadeempresas.es/'],
]

const FAQ = [
  ['Where do I start if I have an idea?', 'Validate the problem with real customers first. Then review accelerator calls and public entrepreneurship support programmes; many are free.'],
  ['What digital grants are there for new companies?', 'Besides accelerator programmes, Kit Digital funded digital solutions for SMEs and self-employed people, but its application period ended in October 2025. We explain it in our guide.'],
  ['Where can I find events for entrepreneurs?', 'Our events calendar lists digital events in Valencia with a confirmed date.'],
]

export default function StartupsValenciaEn() {
  return (
    <main>
      <div className="container" style={{ maxWidth: 960 }}>
        <Breadcrumbs label="Breadcrumbs" items={[['/en/', 'Home'], ['', 'Ecosystem'], ['', 'Startups in Valencia']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Startup ecosystem in Valencia: accelerators, spaces and events</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Valencia has one of the most active startup ecosystems in Spain, with private accelerators, public innovation
              centres and big annual events. Here is a map of the main players and how to approach each one.
            </p>
          </AnswerBox>

          <h2>Main players</h2>
          <div className="stack">
            {ORGS.map(([name, type, desc, url]) => (
              <div key={name} className="card">
                <span className="chip" aria-pressed="false">{type}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{name}</p>
                <p className="small muted">{desc}</p>
                <a href={url} rel="noopener" target="_blank" className="small">Official website</a>
              </div>
            ))}
          </div>
          <p className="source">Descriptions checked against business press and public sources; each organisation publishes the details of its programmes on its own website.</p>

          <h2>Keep learning</h2>
          <ul>
            <li><Link href="/en/ecosystem/grants/kit-digital/">Kit Digital: amounts and current status</Link></li>
            <li><Link href="/en/events/valencia-digital-summit/">Valencia Digital Summit (VDS) 2027</Link></li>
            <li><Link href="/en/events/">Digital events in Valencia</Link></li>
            <li><Link href="/en/services/seo-valencia/">SEO and online visibility for your company</Link></li>
          </ul>

          <h2>Frequently asked questions</h2>
          <Faq items={FAQ} />
        </div>
      </div>
    </main>
  )
}
