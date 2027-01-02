import Link from 'next/link'
import { Breadcrumbs, AnswerBox, Faq, Icon, ArticleJsonLd, RelatedLinks } from '../../../../../components/ui'
import Cta from '../../../../../components/Cta'
import { ClipboardCheck } from 'lucide-react'
import { hreflang } from '../../../../../data/i18n'
import { pageMeta } from '../../../../../data/seo'
import PageJsonLd from '../../../../../components/PageJsonLd'
import { HeadArt, BlockArt } from '../../../../../components/VoidArt'

export const metadata = pageMeta({
  alternates: { canonical: '/en/ecosystem/grants/kit-digital/', languages: hreflang('/ecosistema/ayudas-subvenciones/kit-digital/') },
  title: { absolute: 'Kit Digital: grant amounts by company size, now closed' },
  description: 'Kit Digital stopped taking applications in October 2025. Digital voucher amounts by company size, how it worked and what to do now.',
})

// Figures and status checked 2026-12-20 against the official sources linked in each row (BOE, digital.gob.es, espanadigital.gob.es).
const AMOUNTS = [
  { seg: 'Segment III', size: '0 to under 3 employees', amount: '€3,000', url: 'https://www.boe.es/boe/dias/2024/05/11/pdfs/BOE-A-2024-9523.pdf', src: 'Official State Gazette, May 2024 (raised from €2,000 to €3,000)' },
  { seg: 'Segment II', size: '3 to under 10 employees', amount: '€6,000', url: 'https://www.boe.es/boe/dias/2024/05/11/pdfs/BOE-A-2024-9523.pdf', src: 'Official State Gazette, May 2024' },
  { seg: 'Segment I', size: '10 to under 50 employees', amount: '€12,000', url: 'https://www.boe.es/boe/dias/2022/02/26/pdfs/BOE-B-2022-6065.pdf', src: 'Official State Gazette, 2022 call' },
  { seg: 'Segment IV', size: '50 to under 100 employees', amount: '€25,000', url: 'https://digital.gob.es/content/dam/portal-mtdfp/comunicacion/comunicacion_ministro/2024/12/2024-12-09/NdPkitdigitalmedianas.pdf', src: 'Ministry for Digital Transformation, December 2024' },
  { seg: 'Segment V', size: '100 to under 250 employees', amount: '€29,000', url: 'https://digital.gob.es/content/dam/portal-mtdfp/comunicacion/comunicacion_ministro/2024/12/2024-12-09/NdPkitdigitalmedianas.pdf', src: 'Ministry for Digital Transformation, December 2024' },
]

const STEPS = [
  ['user', 'Registration on Acelera pyme', 'The company created its account and completed the digital diagnostic test.'],
  ['doc', 'Digital voucher application', 'The application was filed on the Red.es electronic office with a digital certificate.'],
  ['search', 'Choice of digitalisation agent', 'The company picked a registered agent and the solutions that fitted its business.'],
  ['send', 'Service agreement', 'The agent submitted the service agreement and Red.es validated it.'],
  ['check', 'Delivery and grant reporting', 'The agent delivered the solution and submitted the paperwork for the grant.'],
]

const FAQ = [
  ['Is Kit Digital still open?', 'No. The application period of the last two open calls ended in late October 2025, which closed the programme to new applications. Companies that already hold a voucher follow the conditions in their grant resolution on acelerapyme.gob.es.'],
  ['How much did Kit Digital give?', 'A digital voucher of between €3,000 and €29,000, depending on the number of employees. The table on this page lists the amount for each segment.'],
  ['Which solutions did it cover?', 'Among others: website and basic internet presence, e-commerce and social media management.'],
  ['Will there be a similar grant?', 'Yes, one is in preparation. Red.es has announced [Kit Digital II, with planned initial funding of €200 million](https://sede.red.gob.es/RestExterno/rest/documentoservice/obtenerBinarioDocumento/MTk3OTA3MQ==), and is collecting proposals on its solutions until 1 February 2027. That document is a consultation: the call and its dates will be published separately on the Red.es electronic office.'],
]

export default function KitDigitalEn() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <ArticleJsonLd headline={'Kit Digital: grant amounts by company size and current status'} description={'Kit Digital stopped taking applications in October 2025. Voucher amounts by company size and what to do now.'} path={'/en/ecosystem/grants/kit-digital/'} lang={'en'} />
      <div className="container">
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Ecosystem'], ['/en/ecosystem/grants/', 'Grants'], ['', 'Kit Digital']]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <div className="head-row"><h1>Kit Digital: grant amounts by company size and current status</h1><HeadArt kind="grants" /></div>
          <AnswerBox updated="December 2026" label="Updated">
            <p>
              Kit Digital has stopped taking applications: the period of the last two open calls ended in late October 2025
              (<a href="https://espanadigital.gob.es/lineas-de-actuacion/programa-kit-digital" rel="nofollow noopener" target="_blank">España Digital</a>). It was a public grant from Red.es that gave SMEs and
              self-employed people a digital voucher of between €3,000 and €29,000, depending on the number of employees, to buy
              digital solutions from a registered digitalisation agent.
            </p>
          </AnswerBox>
        </div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <h2>Kit Digital amounts by company size</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Segment</th><th>Size</th><th className="r">Digital voucher</th><th>Source</th></tr></thead>
              <tbody>
                {AMOUNTS.map((a) => (
                  <tr key={a.seg}>
                    <td><strong>{a.seg}</strong></td>
                    <td>{a.size}</td>
                    <td className="r"><strong>{a.amount}</strong></td>
                    <td className="small"><a href={a.url} rel="nofollow noopener" target="_blank">{a.src}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Maximum voucher amounts. Each call also set maximums per solution category. Official sources are in Spanish.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
          <div>
            <h2>How companies applied for Kit Digital, step by step</h2>
            <ol className="timeline">
              {STEPS.map(([icon, t, d]) => (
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
            <h2>Want to digitalise your business?</h2>
            <div className="card stack">
              <p style={{ margin: 0 }}>
                Not sure which digital solutions suit you (web, SEO, advertising, analytics) or how to put them in place? You start with a free audit, and <Link href="/en/pricing/website-cost-valencia/">prices start from €300 a month</Link>.
              </p>
              <Cta href="/en/quote/?service=auditoria" icon={ClipboardCheck}>Book a free audit</Cta>
            </div>
            <BlockArt kind="signal" />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2>Kit Digital: frequently asked questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <RelatedLinks title='Keep reading' items={[['/en/pricing/website-cost-valencia/', 'SEO and website prices', 'Monthly SEO from €300 and development from €1,500.'], ['/en/services/', 'Digital marketing services', 'SEO, SEO for AI, Google Ads and analytics.'], ['/en/guides/', 'Digital marketing guides', 'Analytics, advertising and SEO step by step.'], ['/en/ecosystem/grants/', 'Grants to digitalise your SME', 'Current status of Kit Digital and IVACE Digitaliza.']]} />
        </div>
      </section>
    </main>
  )
}
