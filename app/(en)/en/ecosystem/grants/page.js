import Link from 'next/link'
import Cta from '../../../../components/Cta'
import { ClipboardCheck } from 'lucide-react'
import { Breadcrumbs, AnswerBox, Faq, ArticleJsonLd, RelatedLinks } from '../../../../components/ui'
import { hreflang } from '../../../../data/i18n'
import { pageMeta } from '../../../../data/seo'
import PageJsonLd from '../../../../components/PageJsonLd'
import { SideArt } from '../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/en/ecosystem/grants/', languages: hreflang('/ecosistema/ayudas-subvenciones/') },
  title: { absolute: 'Digitalisation grants for Valencia SMEs: current status' },
  description: 'Kit Digital (closed October 2025) and IVACE Digitaliza-CV: who can apply, what they cover, last call deadlines and where to watch for the next one.',
})

// Checked 2026-12-25 against the full DOGV call (2025_52080), the DOGV extension of 25 November 2026 and the Generalitat release of 4 December 2026. No open call is confirmed: read the next one on ivace.es.
const STATUS = [
  ['Kit Digital', 'Closed', 'The application period ended in late October 2025.', '/en/ecosystem/grants/kit-digital/'],
  ['IVACE Digitaliza-CV', 'Last call closed', 'Applications from 15 January to 3 March 2026, for industrial and industrial-services SMEs in the Valencian Community.', ''],
]

const DETAILS = [
  ['Who can apply', 'SMEs with both a registered office and a production site in the Valencian Community and at least two employees, in industrial or industry-services activities (CNAE divisions 10 to 43 except property development, 49 to 52 and 72).', 'https://dogv.gva.es/datos/2025/12/26/pdf/2025_52080_es.pdf', 'DOGV, 26 December 2025'],
  ['How much it covers', 'Up to 45% of eligible cost for small companies and up to 35% for medium ones, with a maximum of €175,000 per beneficiary and eligible budgets from €20,000.', 'https://dogv.gva.es/datos/2025/12/26/pdf/2025_52080_es.pdf', 'DOGV, 26 December 2025'],
  ['Which projects', 'Investment in information technology, communications and electronics to implement Industry 4.0.', 'https://www.camaravalencia.com/wp-content/uploads/2023/04/AYUDAS-202425-54.pdf', 'Cámara de Comercio de València'],
  ['Execution period', '1 January 2025 to 31 March 2027, after the extension published in November 2026. Supporting documents are due by 4 May 2027.', 'https://dogv.gva.es/datos/2026/11/25/pdf/2026_36961_es.pdf', 'DOGV, 25 November 2026'],
  ['Advance payment', 'The call lets micro and small companies request an advance of up to 75% of the grant, and medium ones up to 50%, with a guarantee of 25% of the amount advanced.', 'https://dogv.gva.es/datos/2025/12/26/pdf/2025_52080_es.pdf', 'DOGV, 26 December 2025'],
]

const FAQ = [
  ['Is there a grant open right now to digitalise my SME?', 'As of December 2026, neither Kit Digital nor IVACE Digitaliza-CV is taking applications. Red.es is preparing a [Kit Digital II with a planned €200 million](https://sede.red.gob.es/RestExterno/rest/documentoservice/obtenerBinarioDocumento/MTk3OTA3MQ==), with no call published yet. New IVACE lines are published on ivace.es.'],
  ['Can an agency handle my grant application?', 'It can support you with the digital side of the project. Your company signs the application with a digital certificate on the awarding body\'s online portal.'],
  ['Does my SEO or website project fit IVACE Digitaliza-CV?', 'The line targets industrial digitalisation investment. Compare your project with the call rules before counting on the grant, and ask IVACE if in doubt.'],
  ['How many projects did the last call fund?', 'Ivace+i granted [€7.1 million to 231 SME digitalisation projects](https://www.elperiodic.com/ivacei-concede-millones-euros-para-impulsar-digitalizacion-pymes-valencianas_1105975), out of 447 applications, as reported by elperiodic.com on 4 December 2026.'],
]

export default function GrantsEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Digitalisation grants for Valencia SMEs: current status'} description={'Current status of Kit Digital and IVACE Digitaliza-CV: who can apply, what they cover and where to check the next call.'} path={'/en/ecosystem/grants/'} lang={'en'} />
      <div className="container" style={{ maxWidth: 960 }}>
        <SideArt kind="grants" col={960} />
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['/en/ecosystem/startups-valencia/', 'Ecosystem'], ['', 'Grants']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <h1>Digitalisation grants for Valencia SMEs: current status</h1>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              As of December 2026 the two main grants are closed: <Link href="/en/ecosystem/grants/kit-digital/">Kit Digital</Link> closed in October 2025 and
              the last <a href="https://www.ivace.es" rel="nofollow noopener" target="_blank">IVACE Digitaliza-CV</a> call was open from 15 January to 3 March 2026.
              If your company works in industry or industrial services, prepare the project now and watch ivace.es so you can act as soon as the next call is published.
            </p>
          </AnswerBox>

          <h2>Status of each digitalisation grant for SMEs</h2>
          <div className="stack">
            {STATUS.map(([n, state, desc, href]) => (
              <div key={n} className="card">
                <span className="chip">{state}</span>
                <p className="title-md" style={{ marginTop: 12 }}>{n}</p>
                <p className="small muted">{desc}</p>
                {href ? <Link href={href} className="small">See amounts and process</Link> : null}
              </div>
            ))}
          </div>

          <h2>IVACE Digitaliza-CV: what the last call said</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Topic</th><th>Condition</th><th>Source</th></tr></thead>
              <tbody>
                {DETAILS.map(([t, d, url, src]) => (
                  <tr key={t}><td><strong>{t}</strong></td><td>{d}</td><td className="small"><a href={url} rel="nofollow noopener" target="_blank">{src}</a></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Data from the call that closed in March 2026. The next one may change amounts, percentages and requirements.</p>

          <h2>What you can do while you wait for the next one</h2>
          <div className="card stack">
            <p style={{ margin: 0 }}>
              A project with its diagnosis, goals and budget in order reaches the call with an advantage. Start from a free audit of your website and visibility, and check the{' '}
              <Link href="/en/pricing/website-cost-valencia/">SEO prices from €300 a month</Link> to size the digital part.
            </p>
            <Cta href="/en/quote/?service=auditoria" icon={ClipboardCheck}>Request a free audit</Cta>
          </div>

          <h2>Digitalisation grants: frequently asked questions</h2>
          <Faq items={FAQ} />
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Keep reading' items={[['/en/guides/admin/digital-certificate-valencia/', 'Digital certificate in Valencia', 'How to get one to sign your application.'], ['/en/ecosystem/grants/kit-digital/', 'Kit Digital: amounts and current status', 'What the programme was and how it ended.'], ['/en/ecosystem/accelerators/', 'Startup accelerators in Valencia', 'How to choose by stage.'], ['/en/pricing/website-cost-valencia/', 'SEO and website prices', 'Monthly SEO from €300.'], ['/en/guides/', 'Digital marketing guides', 'Analytics, advertising and SEO step by step.']]} />
        </div>
      </section>
    </main>
  )
}
