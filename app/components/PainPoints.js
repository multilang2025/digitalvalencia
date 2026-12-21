import Link from 'next/link'

// Inline links in data files: [text](/path/) for internal pages, [text](https://...) for sources (new tab).
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g

function Prose({ text }) {
  const out = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(last, m.index))
    out.push(m[2].startsWith('/')
      ? <Link key={m.index} href={m[2]}>{m[1]}</Link>
      : <a key={m.index} href={m[2]} target="_blank" rel="noopener">{m[1]}</a>)
    last = m.index + m[0].length
  }
  out.push(text.slice(last))
  return <p>{out}</p>
}

// Customer pain points in prose: heading on the left, reading column on the right (stacked on phones).
export default function PainPoints({ data, alt = false }) {
  if (!data) return null
  return (
    <section className={`section pain${alt ? ' section-alt' : ''}`}>
      <div className="container pain-grid">
        <h2>{data.h2}</h2>
        <div className="pain-body">
          {data.blocks.map(([title, ...paragraphs]) => (
            <div key={title} className="pain-block">
              <h3>{title}</h3>
              {paragraphs.map((p) => <Prose key={p} text={p} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
