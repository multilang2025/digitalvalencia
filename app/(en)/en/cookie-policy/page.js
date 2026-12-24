import Link from 'next/link'
import { Breadcrumbs } from '../../../components/ui'
import { hreflang } from '../../../data/i18n'
import { OWNER } from '../../../data/legal'
import CookieSettings from '../../../(es)/politica-de-cookies/CookieSettings'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/cookie-policy/', languages: hreflang('/politica-de-cookies/') },
  title: 'Cookie policy',
  description: 'Which cookies and browser storage digitalvalencia.com uses, what for, and how to change your choice.',
})

// Must match what the site loads: app/ConsentBanner.js (cookie-consent), app/GoogleAnalytics.js (GA4, Consent Mode v2) and loadAhrefs in app/lib-consent.js (no cookies).
const ROWS = [
  ['cookie-consent, cookie-consent-at', 'Digital Valencia', 'Stores your choice in the cookie notice (local storage, not a cookie).', 'Up to 24 months', 'Necessary'],
  ['_ga, _ga_*', 'Google Analytics 4', 'Tells visitors apart to produce usage statistics.', 'Up to 2 years', 'Analytics, only with consent'],
]

export default function CookiePolicy() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 820 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Cookie policy']]} />
        <article className="section legal" style={{ paddingTop: 24 }}>
          <h1>Cookie policy</h1>
          <p className="small muted">Last updated: 24 December 2026</p>

          <h2>What cookies are</h2>
          <p>
            Cookies are small files a website saves in your browser. Local storage works in a similar way. This policy covers both.
          </p>

          <h2>What this website uses</h2>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Duration</th><th>Type</th></tr></thead>
              <tbody>
                {ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{i === 0 ? <code>{c}</code> : c}</td>)}</tr>)}
              </tbody>
            </table>
          </div>

          <h2>Analytics, only if you accept</h2>
          <p>
            Google Analytics and Ahrefs Web Analytics load only if you accept in the cookie notice. Until you accept, they are not
            downloaded, they receive no data about your visit and no analytics cookies are installed. Ahrefs Web Analytics does not use cookies. Fonts are served from our own server, with no connections to third parties.
          </p>

          <h2>How to change your choice</h2>
          <p>You can change it whenever you like with this button or with "Cookie settings" at the foot of any page. If you refuse, the analytics cookies are deleted. You are asked again after 24 months at most.</p>
          <CookieSettings lang="en" />
          <p style={{ marginTop: 16 }}>
            You can also delete or block cookies in your browser settings.
          </p>

          <h2>Contact</h2>
          <p>
            For any question write to <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>. How we handle your data is explained in
            the <Link href="/en/privacy-policy/">privacy policy</Link>.
          </p>
        </article>
      </div>
    </main>
  )
}
