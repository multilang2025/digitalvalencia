import Link from 'next/link'
import Cta from '../../../../components/Cta'
import { ClipboardCheck } from 'lucide-react'
import { Breadcrumbs, AnswerBox, Faq, ArticleJsonLd, RelatedLinks } from '../../../../components/ui'
import { hreflang } from '../../../../data/i18n'
import { pageMeta } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'
import { SideArt } from '../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/en/ecosystem/accelerators/', languages: hreflang('/ecosistema/aceleradoras/') },
  title: { absolute: 'Startup accelerators in Valencia: how to choose one' },
  description: 'Lanzadera, Mission (formerly Demium), València Innovation Capital and sector programmes: what each Valencia accelerator offers and how to choose.',
})

// Checked 2026-12-20 against each organisation's own site and the VIC 2025 programming document. Dates and amounts change by call: every row points to the source.
const ORGS = [
  ['Lanzadera', 'Business accelerator', 'Part of Marina de Empresas with EDEM and Angels. Its site presents an acceleration programme and an open innovation programme, and runs open days with online registration.', 'https://lanzadera.es/'],
  ['Mission (formerly Demium)', 'Early-stage venture capital', 'Started in 2013 as the Valencian incubator Demium. In January 2026 it was renamed Mission, and its site presents it as a pre-seed and seed venture capital investor, so confirm there how it works with new startups.', 'https://www.demium.com/'],
  ['València Innovation Capital', 'Public innovation ecosystem', 'Brings together the support programmes of Valencia City Council, with Las Naves and La Harinera as spaces. It publishes its acceleration, training and grants schedule every year.', 'https://valenciainnovationcapital.com/'],
]

// From the VIC 2025 programming document. Dates, grants and eligibility change with each call: confirm on the official page before applying.
const VIC = [
  ['Acceleration Programme for SEED startups', 'Early-stage startups', 'Coworking at La Harinera, workshops, mentoring, networking events and investor access. The 2025 document lists €25,000 per startup over 12 months.'],
  ['AGRO·LAB', 'Agri-food innovation', 'Four months, focused on food-waste prevention, with €10,000 in prizes and funding.'],
  ['FU-Tourism', 'Tourism SMEs and startups', 'Six months for sustainable and digital tourism solutions, with €20,000 plus up to €30,000 more in 2025.'],
  ['Gaming Acceleration Programme', 'Video game developers', 'A 2025 call open to developers and also to unemployed people with a new idea.'],
  ['AI Acceleration Programme', 'Innovative entrepreneurs, preferably in AI', 'A 2024 and 2025 call for new or early-stage companies.'],
  ['SKYLAB and cybersecurity', 'Tech and cybersecurity startups', 'SKYLAB: three to five months, run by Cámara Valencia with the support of Startup Valencia and CEEI, with training, networking and funding. Cybersecurity: up to six months, with €10,000 in prizes.'],
]

const FAQ = [
  ['Which accelerator fits me if I only have an idea?', 'Start with the public programmes of València Innovation Capital: some accept people who only have the idea and offer mentoring and coworking. Once you have a product and first customers, compare with Lanzadera.'],
  ['Does joining an accelerator cost money?', 'It depends on each programme and call. The public programmes in the València Innovation Capital 2025 document list no entry fee; confirm the terms in the current call.'],
  ['Where do I see if a call is open?', "On each organisation's website. The 2024 and 2025 dates on this page are historical and change every year."],
  ['How do customers find me while I am in a programme?', 'Look after local SEO and your business profile from day one. The local SEO guide explains how.'],
]

export default function AcceleratorsEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Startup accelerators in Valencia: how to choose yours'} description={'What Lanzadera, Mission (formerly Demium) and València Innovation Capital offer, with the 2025 sector programmes, and how to choose by stage.'} path={'/en/ecosystem/accelerators/'} lang={'en'} />
      <div className="container" style={{ maxWidth: 960 }}>
        <SideArt kind="orbit" col={960} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['/en/ecosystem/startups-valencia/', 'Ecosystem'], ['', 'Accelerators']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Startup accelerators in Valencia: how to choose yours</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              If your startup is in Valencia you have three doors: <a href="https://lanzadera.es/" rel="nofollow noopener" target="_blank">Lanzadera</a> if you already have a product,
              {' '}<a href="https://valenciainnovationcapital.com/" rel="nofollow noopener" target="_blank">València Innovation Capital</a> if you want public programmes by stage or sector, and
              {' '}<a href="https://www.demium.com/" rel="nofollow noopener" target="_blank">Mission (formerly Demium)</a> if an early-stage investor interests you. Choose by stage and
              sector, and read the current call before applying: dates and amounts change every year.
            </p>
          </AnswerBox>

          <h2>Accelerators and startup support in Valencia: three key organisations</h2>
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

          <h2>Programmes by sector and stage in the 2025 schedule</h2>
          <p>
            València Innovation Capital published a{' '}
            <a href="https://valenciainnovationcapital.com/wp-content/uploads/2025/07/VIC-Programming-25_EN_Optimizado.pdf" rel="nofollow noopener" target="_blank">2025 schedule with several acceleration programmes</a>.
            Use this table to see what kind of support exists, then look for the current edition on their site.
          </p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Programme</th><th>Who it is for</th><th>What it included in 2025</th></tr></thead>
              <tbody>
                {VIC.map(([n, who, what]) => (
                  <tr key={n}><td><strong>{n}</strong></td><td>{who}</td><td className="small">{what}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Source: València Innovation Capital 2025 schedule. Amounts and deadlines are those of that edition.</p>

          <h2>How to choose an accelerator by startup stage</h2>
          <div className="stack">
            <div className="card"><p className="title-md">You only have the idea</p><p className="small muted">Prioritise the public València Innovation Capital programmes: they offer mentoring, coworking and ecosystem contacts to validate before you invest.</p></div>
            <div className="card"><p className="title-md">You have a product and first customers</p><p className="small muted">Compare Lanzadera's acceleration programme with the sector programmes if your business is in tourism, agri-food, gaming, AI or cybersecurity.</p></div>
            <div className="card"><p className="title-md">You are looking for investment</p><p className="small muted">First see which investors back each programme and which round stage they cover, and confirm on the Mission (formerly Demium) site how it selects startups today.</p></div>
          </div>

          <h2>While you accelerate, let customers find you</h2>
          <div className="card stack">
            <p style={{ margin: 0 }}>
              An accelerator gives you method and contacts, and your customers keep searching on Google. With <Link href="/en/guides/seo/local-seo/">local SEO</Link> and a well-kept business profile you show up when people search nearby, and
              {' '}<Link href="/en/pricing/website-cost-valencia/">monthly SEO starts from €300</Link>.
            </p>
            <Cta href="/en/quote/?service=auditoria" icon={ClipboardCheck}>Request a free audit</Cta>
          </div>

          <h2>Accelerators in Valencia: frequently asked questions</h2>
          <Faq items={FAQ} />
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Keep reading' items={[['/en/ecosystem/startups-valencia/', 'Startup ecosystem in Valencia', 'Players, spaces and events.'], ['/en/ecosystem/grants/', 'Grants to digitalise your SME', 'Current status of Kit Digital and IVACE Digitaliza.'], ['/en/events/valencia-digital-summit/', 'Valencia Digital Summit 2027', '20 and 21 October 2027.'], ['/en/guides/seo/local-seo/', 'Local SEO', 'How to show up when customers search nearby.']]} />
        </div>
      </section>
    </main>
  )
}
