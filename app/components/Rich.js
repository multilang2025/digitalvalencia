import Link from 'next/link'

// Inline links in data files: [text](/path/) for internal pages, [text](https://...) for sources (new tab).
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g

// The text without link markup, for schema and metadata.
export const plain = (text) => text.replace(LINK, '$1')

export default function Rich({ text }) {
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
  return out
}
