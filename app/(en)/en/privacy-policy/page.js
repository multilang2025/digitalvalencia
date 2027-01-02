import Link from 'next/link'
import { Breadcrumbs } from '../../../components/ui'
import { hreflang } from '../../../data/i18n'
import { OWNER, PRIVACY_UPDATED_EN } from '../../../data/legal'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/privacy-policy/', languages: hreflang('/politica-de-privacidad/') },
  title: 'Privacy policy',
  description: 'Who processes your data on digitalvalencia.com, why, for how long, and how to exercise your rights.',
})

// English version of app/(es)/politica-de-privacidad/page.js. Keep both in step with what the site really collects.
export default function PrivacyPolicy() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 820 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Privacy policy']]} />
        <article className="section legal" style={{ paddingTop: 24 }}>
          <h1>Privacy policy</h1>
          <p className="small muted">Last updated: {PRIVACY_UPDATED_EN}</p>

          <h2>Data controller</h2>
          <p>
            The controller of the personal data processed on digitalvalencia.com is {OWNER.name} (tax ID {OWNER.nif}),
            {' '}{OWNER.addressEn}, which operates this website under the trade name {OWNER.tradeName}. For any question about your
            data, write to <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a> or call <a href={OWNER.phoneHref}>{OWNER.phone}</a>.
          </p>

          <h2>What data we process and why</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>When</th><th>Data</th><th>Purpose</th><th>Legal basis</th></tr></thead>
              <tbody>
                <tr>
                  <td>You browse the website</td>
                  <td>Technical data: IP address, browser, pages requested</td>
                  <td>Serve the website and keep it secure</td>
                  <td>Legitimate interest</td>
                </tr>
                <tr>
                  <td>You accept analytics</td>
                  <td>Google Analytics identifiers and website usage data (Google Analytics and Ahrefs Web Analytics)</td>
                  <td>Usage statistics to improve our content</td>
                  <td>Consent</td>
                </tr>
                <tr>
                  <td>You request a quote with the form</td>
                  <td>Name, email, company (optional), service, budget, timing, message (optional) and language</td>
                  <td>Answer your request and send you a quote</td>
                  <td>Consent</td>
                </tr>
                <tr>
                  <td>You write to us by email or WhatsApp, or call us</td>
                  <td>Name, contact details and whatever you tell us</td>
                  <td>Reply to you and handle your request</td>
                  <td>Your request and our legitimate interest in answering it</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            We do not sell your data or use it for automated decisions that affect you. The newsletter is not
            active yet: we will update this policy before it is.
          </p>

          <h2>Who we share data with</h2>
          <ul>
            <li><strong>Web hosting provider</strong>, which keeps the server's technical logs as a data processor.</li>
            <li><strong>Google</strong> (Google Analytics), only if you accept analytics cookies. Google may process data outside the European Economic Area under the EU-US Data Privacy Framework and standard contractual clauses.</li>
            <li><strong>Ahrefs</strong> (Ahrefs Web Analytics, no cookies), only if you accept analytics. It may process data outside the European Economic Area.</li>
            <li><strong>Supabase</strong>, where we store quote form requests, as a data processor. It may process data outside the European Economic Area.</li>
            <li><strong>Resend</strong>, which emails the team and sends you the confirmation of your request, as a data processor. It may process data outside the European Economic Area.</li>
            <li><strong>Slack</strong>, where the team is notified of each quote form request.</li>
            <li><strong>Cloudflare</strong> (Turnstile), which checks that the form is sent by a person and not an automated program. It may process data outside the European Economic Area.</li>
            <li><strong>Kapso and Meta</strong> (WhatsApp), which may pass quote form requests on to the team by WhatsApp. They may process data outside the European Economic Area.</li>
            <li>Public authorities, where the law requires it.</li>
          </ul>

          <h2>How long we keep it</h2>
          <ul>
            <li>Emails, requests and quote requests: for as long as needed to handle them and, afterwards, during the legal limitation periods for claims.</li>
            <li>Google Analytics data: 2 months (retention set in the Google Analytics property).</li>
            <li>Server technical logs: the hosting provider's retention period, for security only.</li>
          </ul>

          <h2>Your rights</h2>
          <p>
            You can ask for access to, rectification, erasure, restriction and portability of your data, object to its processing and
            withdraw your consent at any time by writing to <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>. We will reply within
            one month at most (extendable by two months for complex requests), free of charge. If you think we are not handling your
            data properly, you can complain to the <a href="https://www.aepd.es/" target="_blank" rel="nofollow noopener">Spanish Data Protection Agency (AEPD)</a>.
          </p>

          <h2>Cookies</h2>
          <p>Which cookies we use and how to change your choice: <Link href="/en/cookie-policy/">cookie policy</Link>.</p>
        </article>
      </div>
    </main>
  )
}
