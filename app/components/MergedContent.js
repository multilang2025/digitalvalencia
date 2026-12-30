import '../content.css'
import { mergedInto } from '../data/content'

// Text taken over from mikebastin.com/es/ pages merged into this one (content/merged.json). `bare` when the parent already sets the width.
export default function MergedContent({ path, bare }) {
  const parts = mergedInto(path)
  if (!parts.length) return null
  const body = parts.map((html, i) => <section key={i} className="mig post-body" dangerouslySetInnerHTML={{ __html: html }} />)
  return bare ? body : <section className="section"><div className="container" style={{ maxWidth: 880 }}>{body}</div></section>
}
