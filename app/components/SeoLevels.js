import { SEO_FROM, SEO_LEVELS, SEO_LEVELS_NOTE, eur, eurEn } from '../data/pricing'
import { LevelArt } from './PriceArt'

const T = {
  es: { from: 'Desde', month: '/mes', hours: (n) => `Bolsa de ${n} horas al mes`, fmt: eur },
  en: { from: 'From', month: '/month', hours: (n) => `Pack of ${n} hours a month`, fmt: eurEn },
}

// The three monthly SEO levels (app/data/pricing.js), on the home and pricing pages.
export default function SeoLevels({ lang = 'es', art = false }) {
  const t = T[lang]
  return (
    <>
      <div className="grid grid-3">
        {SEO_LEVELS.map((l, i) => (
          <div key={l.hours} className="card">
            {art && <LevelArt level={i + 1} />}
            <h3 className="title-md">{l[lang][0]}</h3>
            <p className="num" style={{ fontSize: 32, lineHeight: '38px', fontWeight: 700, margin: '0 0 8px' }}><span className="small muted">{t.from} </span>{t.fmt(SEO_FROM[i])}<span className="small muted"> {t.month}</span></p>
            <p className="small" style={{ margin: '0 0 4px', fontWeight: 700 }}>{t.hours(l.hours)}</p>
            <p className="small muted" style={{ margin: 0 }}>{l[lang][1]}</p>
          </div>
        ))}
      </div>
      <p className="source">{SEO_LEVELS_NOTE[lang]}</p>
    </>
  )
}
