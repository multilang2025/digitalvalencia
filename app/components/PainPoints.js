import Rich from './Rich'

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
              {paragraphs.map((p) => <p key={p}><Rich text={p} /></p>)}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
