import Link from 'next/link'
import { Breadcrumbs } from '../../../components/ui'
import { hreflang } from '../../../data/i18n'
import { OWNER, LEGAL_UPDATED_EN } from '../../../data/legal'
import { pageMeta } from '../../../data/seo'
import PageJsonLd from '../../../components/PageJsonLd'

export const metadata = pageMeta({
  alternates: { canonical: '/en/legal-notice/', languages: hreflang('/aviso-legal/') },
  title: 'Legal notice',
  description: 'Who owns digitalvalencia.com: BeTranslated SL, trading as Digital Valencia, with its tax ID, address and contact details.',
})

// English version of app/(es)/aviso-legal/page.js. The Spanish page is the reference text.
export default function LegalNotice() {
  return (
    <main>
      <PageJsonLd meta={metadata} />
      <div className="container" style={{ maxWidth: 820 }}>
        <Breadcrumbs path={metadata.alternates.canonical} items={[['/en/', 'Home'], ['', 'Legal notice']]} />
        <article className="section legal" style={{ paddingTop: 24 }}>
          <h1>Legal notice</h1>
          <p className="small muted">Last updated: {LEGAL_UPDATED_EN}</p>

          <h2>Who owns this website</h2>
          <p>
            In compliance with Spanish Law 34/2002 on information society services and electronic commerce (LSSI-CE), we inform you
            that digitalvalencia.com is operated under the trade name {OWNER.tradeName}, which belongs to
            the <a href={OWNER.groupUrl} target="_blank" rel="noopener">BeTranslated group</a>. The owner is:
          </p>
          <ul>
            <li><strong>Owner:</strong> {OWNER.name} (trade name: {OWNER.tradeName})</li>
            <li><strong>Tax ID (CIF):</strong> {OWNER.nif}</li>
            <li><strong>Registered address:</strong> {OWNER.addressEn}</li>
            <li><strong>Email:</strong> <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a></li>
            <li><strong>Phone:</strong> <a href={OWNER.phoneHref}>{OWNER.phone}</a></li>
          </ul>

          <h2>What Digital Valencia is</h2>
          <p>
            Digital Valencia is the trade name under which BeTranslated SL helps businesses in Valencia with their digital
            transformation and offers SEO and digital marketing services. We also publish guides, price data and an events calendar.
          </p>

          <h2>Terms of use</h2>
          <p>
            By browsing this website you agree to use it lawfully and in good faith. You may not use it to harm the site, other
            users or third parties, or to send unlawful content, unsolicited advertising or malicious code.
          </p>

          <h2>Content and accuracy</h2>
          <p>
            We check the data we publish and cite its source and date. Even so, prices, grants, deadlines and event dates change:
            before making a decision, check them at the official source we link to. The content of this website is for information
            only and is not legal, tax or professional advice.
          </p>
          <p>
            The events calendar gathers public information from organisers. Listing an event is not an endorsement or a guarantee.
            If you run an event and want it corrected or removed, write to <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>.
          </p>

          <h2>Links to other websites</h2>
          <p>
            We link to third-party websites (public bodies, companies, event organisers) so you can check the source. We do not
            control their content or answer for it, and we will remove any link as soon as we learn it leads to unlawful content.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The texts, design, data we compile and the code of this website belong to {OWNER.name} or are used with permission. You
            may quote short extracts if you link back to the source page. Trademarks, logos and names of other companies belong to
            their owners.
          </p>

          <h2>Personal data and cookies</h2>
          <p>
            How we handle your data is explained in the <Link href="/en/privacy-policy/">privacy policy</Link>, and which cookies we
            use in the <Link href="/en/cookie-policy/">cookie policy</Link>.
          </p>

          <h2>Governing law</h2>
          <p>
            This legal notice is governed by Spanish law. For any dispute, and unless the law provides otherwise for consumers, the
            parties submit to the courts of Valencia.
          </p>
        </article>
      </div>
    </main>
  )
}
