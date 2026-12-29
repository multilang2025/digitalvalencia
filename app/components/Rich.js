import Link from 'next/link'

// Inline links in data files: [text](/path/) for internal pages, [text](https://...) for sources (new tab).
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g

// Links to outside sources are nofollow (owner, 2026-12-29); our own sites stay followed.
const OWN = /^https:\/\/(www\.)?(betranslated\.[a-z.]+|mikebastin\.com|valenciamove\.com)(\/|$)/
export const outRel = (url) => (OWN.test(url) ? 'noopener' : 'nofollow noopener')

// The text without link markup, for schema and metadata.
export const plain = (text) => text.replace(LINK, '$1')

export default function Rich({ text }) {
  const out = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(last, m.index))
    out.push(m[2].startsWith('/')
      ? <Link key={m.index} href={m[2]}>{m[1]}</Link>
      : <a key={m.index} href={m[2]} target="_blank" rel={outRel(m[2])}>{m[1]}</a>)
    last = m.index + m[0].length
  }
  out.push(text.slice(last))
  return out
}
