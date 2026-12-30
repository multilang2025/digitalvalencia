import { Breadcrumbs, AnswerBox, Faq, AuthorBox, ArticleJsonLd, RelatedLinks } from './ui'
import Rich, { outRel } from './Rich'
import PageJsonLd from './PageJsonLd'
import Cta from './Cta'
import GuideImage from './GuideImage'
import MergedContent from './MergedContent'
import { GUIDE_IMAGES } from '../data/guide-images'
import { GUIDES } from '../data/guides'
import { pageMeta } from '../data/seo'
import { SideArt } from './VoidArt'

const SIDE_KIND = { 'seo-local': 'map', 'google-business-profile': 'map', 'certificado-digital': 'grants', 'digital-nomad': 'orbit', 'marca-blanca': 'people' }

const T = {
  es: { home: ['/', 'Inicio'], hub: ['/guias/', 'Guías'], crumbs: 'Migas de pan', updated: 'diciembre de 2026', label: 'Actualizado', mistakes: 'Errores habituales', faq: 'Preguntas frecuentes', more: 'Sigue leyendo', source: 'Fuente', lang: 'es' },
  en: { home: ['/en/', 'Home'], hub: ['/en/guides/', 'Guides'], crumbs: 'Breadcrumbs', updated: 'December 2026', label: 'Updated', mistakes: 'Common mistakes', faq: 'Frequently asked questions', more: 'Keep reading', source: 'Source', lang: 'en' },
}

// Data-driven guide (app/data/guides.js): client-first answer, sourced sections, mistakes, FAQ, related links and a link to the service.
export default function GuidePage({ guide, lang = 'es' }) {
  const g = GUIDES[guide][lang]
  const t = T[lang]
  const topic = g.title.split(':')[0]
  const sources = g.sections.flatMap((sec) => sec.sources || (sec.source ? [sec.source] : []))
  const citations = [...new Map(sources.map((x) => [x[1], x])).values()]
  return (
    <main>
      <PageJsonLd meta={guideMetadata(guide, lang)} />
      <ArticleJsonLd headline={g.h1} description={g.description} path={g.path} lang={lang} image={GUIDE_IMAGES[guide]?.src} citations={citations} />
      <div className="container" style={{ maxWidth: 880 }}>
        <SideArt kind={SIDE_KIND[guide] || 'signal'} />
        <Breadcrumbs path={g.path} label={t.crumbs} items={[t.home, t.hub, ['', g.title.split(':')[0]]]} />
        <article className="section" style={{ paddingTop: 24 }}>
          <h1>{g.h1}</h1>
          <GuideImage guide={guide} lang={lang} />
          <AnswerBox updated={t.updated} label={t.label}><p>{g.answer}</p></AnswerBox>
          {g.checked && <p className="source">{g.checked}</p>}

          {g.sections.map((sec) => (
            <section key={sec.h2}>
              <h2>{sec.h2}</h2>
              {sec.intro && <p><Rich text={sec.intro} /></p>}
              {sec.items && (
                <div className="grid grid-3">
                  {sec.items.map(([term, text]) => (
                    <div key={term} className="card"><p className="title-md">{term}</p><p className="small muted" style={{ margin: 0 }}>{text}</p></div>
                  ))}
                </div>
              )}
              {sec.steps && <ol>{sec.steps.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>}
              {sec.note && <p style={{ marginTop: 16 }}><Rich text={sec.note} /></p>}
              {(sec.sources || (sec.source && [sec.source])) && (
                <p className="source">{t.source}: {(sec.sources || [sec.source]).map(([label, url], i) => (
                  <span key={label}>{i > 0 && ' · '}<a href={url} rel={outRel(url)} target="_blank">{label}</a></span>
                ))}.</p>
              )}
            </section>
          ))}

          <MergedContent path={g.path} bare />

          <h2>{g.mistakesTitle || `${topic}: ${t.mistakes.toLowerCase()}`}</h2>
          <ul>{g.mistakes.map((m) => <li key={m}><Rich text={m} /></li>)}</ul>

          <h2>{g.faqTitle || `${topic}: ${t.faq.toLowerCase()}`}</h2>
          <Faq items={g.faq} />

          <div style={{ marginTop: 32 }}><Cta href={g.service[0]} variant="outline">{g.service[1]}</Cta></div>
          <RelatedLinks title={t.more} items={g.related} />
          <div style={{ marginTop: 32 }}><AuthorBox lang={lang} /></div>
        </article>
      </div>
    </main>
  )
}

export function guideMetadata(guide, lang, esPath) {
  const g = GUIDES[guide][lang]
  return pageMeta({
    alternates: { canonical: g.path, ...(esPath && { languages: { 'es-ES': esPath, en: GUIDES[guide].en.path, 'x-default': esPath } }) },
    title: { absolute: g.title },
    description: g.description,
  })
}
