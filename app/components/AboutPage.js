import { Breadcrumbs, AnswerBox } from './ui'
import { ClipboardCheck } from 'lucide-react'
import Cta from './Cta'
import MergedContent from './MergedContent'
import PageJsonLd from './PageJsonLd'
import { pageMeta } from '../data/seo'
import { ABOUT } from '../data/about'
import { OWNER } from '../data/legal'
import { hreflang } from '../data/i18n'
import { HeadArt } from './VoidArt'

export const aboutMetadata = (lang) => pageMeta({
  alternates: { canonical: ABOUT[lang].path, languages: hreflang(ABOUT.es.path) },
  title: { absolute: ABOUT[lang].title },
  description: ABOUT[lang].description,
})

export default function AboutPage({ lang = 'es' }) {
  const a = ABOUT[lang]
  const [home, homeLabel, label] = a.crumb
  return (
    <main>
      <PageJsonLd meta={aboutMetadata(lang)} />
      <div className="container">
        <Breadcrumbs path={a.path} items={[[home, homeLabel], ['', label]]} />
        <div className="section" style={{ paddingTop: 24 }}>
          <div className="head-row"><h1>{a.h1}</h1><HeadArt kind="people" /></div>
          <AnswerBox><p>{a.answer}</p></AnswerBox>
          <div className="grid grid-3" style={{ marginTop: 32 }}>
            {a.blocks.map(([t, d]) => (
              <div key={t} className="card">
                <h2 className="title-md">{t}</h2>
                <p className="muted" style={{ margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
          <h2 style={{ marginTop: 48 }}>{a.teamTitle}</h2>
          <p>{a.teamIntro}</p>
          <ul className="grid" style={{ listStyle: 'none', padding: 0, margin: '24px 0 0', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
            {a.team.map((m) => (
              <li key={m.photo}>
                <img src={m.photo} alt={`${m.name}, ${m.role}`} width={640} height={800} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 12, display: 'block' }} />
                <h3 className="title-md" style={{ margin: '12px 0 4px' }}>{m.name}</h3>
                <p className="small muted" style={{ margin: 0 }}>{m.role}</p>
              </li>
            ))}
          </ul>
          <MergedContent path={a.path} bare />
          <h2 style={{ marginTop: 48 }}>{a.companyTitle}</h2>
          <p>{a.company(OWNER)}</p>
          <p>{a.more} <a href="https://mikebastin.com/" rel="noopener" target="_blank">mikebastin.com</a>.</p>
          <div className="row" style={{ marginTop: 24 }}>
            <Cta href={a.cta[0]} icon={ClipboardCheck}>{a.cta[1]}</Cta>
            <Cta href={a.services[0]} variant="outline">{a.services[1]}</Cta>
          </div>
        </div>
      </div>
    </main>
  )
}
