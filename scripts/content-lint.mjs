// Content lint: crawls the built site and checks the rules in docs/12-editorial-style.md.
// Usage: npm run build && PORT=3111 npm run start &   then   node scripts/content-lint.mjs http://localhost:3111 [--json out.json]
// Exit code 1 when an ERROR is found (dashes, broken or redirected internal links, missing H1, orphans). Warnings only inform.
const base = (process.argv[2] || 'http://localhost:3111').replace(/\/$/, '')
const jsonOut = process.argv.includes('--json') ? process.argv[process.argv.indexOf('--json') + 1] : null
const SITE = 'https://digitalvalencia.com'
const FORM = /\/presupuesto\/|\/en\/quote\//
const LEGAL = /aviso-legal|politica-de|legal-notice|privacy-policy|cookie-policy|mapa-del-sitio|\/sitemap\//
const OWN_VOICE_OK = /sobre-nosotros|\/en\/about\//

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
const text = (html) => decode(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const all = (html, re) => [...html.matchAll(re)]
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1]

const get = async (path) => {
  const r = await fetch(base + path, { redirect: 'manual' })
  return { status: r.status, location: r.headers.get('location'), html: r.status === 200 ? await r.text() : '' }
}

const sm = await (await fetch(base + '/sitemap.xml')).text()
const paths = all(sm, /<loc>([^<]+)<\/loc>/g).map((m) => m[1].replace(SITE, '') || '/')
const pages = {}
const issues = []
const add = (level, path, rule, detail) => issues.push({ level, path, rule, detail })

for (const path of paths) {
  const { status, html } = await get(path)
  if (status !== 200) { add('ERROR', path, 'status', `sitemap URL answers ${status}`); continue }
  const lang = (html.match(/<html[^>]*lang="([^"]+)"/) || [])[1]
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '')
  const desc = decode(attr((html.match(/<meta name="description"[^>]*>/) || [''])[0], 'content') || '')
  const canonical = attr((html.match(/<link rel="canonical"[^>]*>/) || [''])[0], 'href')
  const hreflang = all(html, /<link rel="alternate"[^>]*hrefLang="([^"]+)"[^>]*>/gi).map((m) => [m[1], attr(m[0], 'href')])
  const main = (html.match(/<main[\s\S]*<\/main>/) || [html])[0]
  const heads = all(main, /<(h[1-4])[^>]*>([\s\S]*?)<\/\1>/g).map((m) => [m[1], text(m[2])])
  const paras = all(main, /<(p|li)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g).map((m) => text(m[2])).filter(Boolean)
  const links = (scope) => all(scope, /<a\s[^>]*>/g).map((m) => ({ href: decode(attr(m[0], 'href') || ''), target: attr(m[0], 'target'), rel: attr(m[0], 'rel') || '' }))
  const faqs = all(main.replace(/<details class="mig-toc[\s\S]*?<\/details>/g, ''), /<details[^>]*>\s*<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g).map((m) => [text(m[1]), text(m[2])])
  pages[path] = { lang, title, desc, canonical, hreflang, heads, paras, mainLinks: links(main), allLinks: links(html), faqs, visible: text(main), words: text(main).split(' ').length }
}

const internal = (href) => href.startsWith('/') && !href.startsWith('//') ? href.split('#')[0].split('?')[0] : href.startsWith(SITE) ? href.replace(SITE, '').split('#')[0] || '/' : null
const inbound = Object.fromEntries(paths.map((p) => [p, new Set()]))
const targets = new Set()

for (const [path, p] of Object.entries(pages)) {
  const en = path.startsWith('/en/')
  // head
  if (!p.title) add('ERROR', path, 'title', 'missing')
  else if (p.title.length > 62) add('WARN', path, 'title', `${p.title.length} chars: ${p.title}`)
  if (!p.desc) add('ERROR', path, 'description', 'missing')
  else if (p.desc.length > 160 || p.desc.length < 70) add('WARN', path, 'description', `${p.desc.length} chars`)
  if (p.lang !== (en ? 'en' : 'es')) add('ERROR', path, 'lang', `html lang=${p.lang}`)
  if (p.canonical !== SITE + path) add('ERROR', path, 'canonical', String(p.canonical))
  if (!LEGAL.test(path) && p.hreflang.length && !p.hreflang.some(([l]) => l.startsWith(en ? 'es' : 'en'))) add('INFO', path, 'hreflang', 'no twin in the other language')
  const h1 = p.heads.filter(([t]) => t === 'h1')
  if (h1.length !== 1) add('ERROR', path, 'h1', `${h1.length} H1`)
  const firstH2 = p.heads.find(([t]) => t === 'h2')
  if (firstH2 && !LEGAL.test(path) && (firstH2[1].length < 30 || firstH2[1].length > 80)) add('INFO', path, 'first-h2-length', `${firstH2[1].length}: ${firstH2[1]}`)
  for (const [t, h] of p.heads) if (/^(faq|preguntas frecuentes|frequently asked questions)$/i.test(h)) add('WARN', path, 'bare-faq-heading', h)
  // copy
  const dash = p.visible.match(/.{0,40}[\u2013\u2014].{0,40}/g)
  if (dash) add('ERROR', path, 'dash', dash.slice(0, 3).join(' | '))
  for (const s of [p.title, p.desc]) if (/[\u2013\u2014]/.test(s)) add('ERROR', path, 'dash-in-head', s)
  if (!LEGAL.test(path)) {
    const hard = p.visible.match(/.{0,50}(precio cerrado|fixed price|precio fijo|\b(en|in|within|menos de|under)\s+\d+\s*(h|horas|hours|días|dias|days|semanas|weeks)\b|24\s*(h|horas|hours)\b|\b\d+\s*días de (preaviso|antelación)|days'? notice).{0,40}/gi)
    if (hard) add('WARN', path, 'hard-time-or-price', hard.slice(0, 4).join(' | '))
    if (!OWN_VOICE_OK.test(path)) {
      const lead = [...p.heads.map(([, h]) => h), p.paras[0] || ''].join(' \n ')
      const we = lead.match(/.{0,30}\b(somos|nuestr[oa]s?|te ayudamos|empezamos|we are|we help|our)\b.{0,30}/gi)
      if (we) add('WARN', path, 'we-voice-in-headings', we.slice(0, 3).join(' | '))
    }
    for (const para of p.paras) {
      const w = para.split(' ').length
      const sentences = para.split(/[.!?]+\s/).filter((s) => s.length > 20).length
      if (w > 95 || sentences > 5) add('WARN', path, 'wall-of-text', `${w} words, ${sentences} sentences: ${para.slice(0, 70)}...`)
    }
    if (/(^|\s)0[1-9](\s|$)/.test(p.heads.map(([, h]) => h).join(' '))) add('WARN', path, 'numbering-tell', 'heading starts with 01, 02...')
    if (p.words < 250) add('INFO', path, 'thin', `${p.words} words`)
  }
  // FAQ
  if (p.faqs.length && (p.faqs.length < 4 || p.faqs.length > 8)) add('INFO', path, 'faq-count', `${p.faqs.length} questions`)
  for (const [q, a] of p.faqs) {
    if (!q.endsWith('?')) add('WARN', path, 'faq-question', q)
    const w = a.split(' ').length
    if (w < 15 || w > 100) add('INFO', path, 'faq-answer-length', `${w} words: ${q}`)
  }
  // links
  for (const l of p.allLinks) {
    const t = internal(l.href)
    if (t === null) {
      if (/^https?:/.test(l.href) && !l.href.includes('wa.me/') && (l.target !== '_blank' || !/noopener/.test(l.rel))) add('WARN', path, 'external-link-attrs', l.href)
      continue
    }
    targets.add(t)
    if (!t.endsWith('/') && !/\.[a-z0-9]{2,5}$/.test(t)) add('ERROR', path, 'link-no-trailing-slash', t)
  }
  for (const l of p.mainLinks) { const t = internal(l.href); if (t && inbound[t] && t !== path) inbound[t].add(path) }
  if (!LEGAL.test(path) && !FORM.test(path) && p.mainLinks.filter((l) => internal(l.href)).length < 3) add('WARN', path, 'few-links-out', 'fewer than 3 internal links in the content')
}

// every internal link target answers 200 directly
for (const t of targets) {
  if (pages[t]) continue
  const r = await get(t)
  if (r.status !== 200) add('ERROR', t, 'broken-or-redirected-link', `${r.status}${r.location ? ' -> ' + r.location : ''}; linked from ${Object.entries(pages).filter(([, p]) => p.allLinks.some((l) => internal(l.href) === t)).map(([k]) => k).slice(0, 4).join(', ')}`)
}
// inbound links from page content (menus and footer do not count)
for (const [path, set] of Object.entries(inbound)) {
  if (path === '/' || path === '/en/' || LEGAL.test(path)) continue
  if (set.size === 0) add('ERROR', path, 'orphan', 'no link from the content of any page')
  else if (set.size < 3) add('WARN', path, 'few-inbound', `${set.size}: ${[...set].join(', ')}`)
}
// duplicates
for (const key of ['title', 'desc']) {
  const seen = {}
  for (const [path, p] of Object.entries(pages)) (seen[p[key]] ||= []).push(path)
  for (const [v, list] of Object.entries(seen)) if (v && list.length > 1) add('ERROR', list[0], `duplicate-${key}`, `${list.join(', ')}: ${v.slice(0, 60)}`)
}
{
  const seen = {}
  for (const [path, p] of Object.entries(pages)) { const h = p.heads.find(([t]) => t === 'h1')?.[1]; if (h) (seen[h] ||= []).push(path) }
  for (const [v, list] of Object.entries(seen)) if (list.length > 1) add('ERROR', list[0], 'duplicate-h1', `${list.join(', ')}: ${v}`)
}

const order = { ERROR: 0, WARN: 1, INFO: 2 }
issues.sort((a, b) => order[a.level] - order[b.level] || a.rule.localeCompare(b.rule) || a.path.localeCompare(b.path))
for (const i of issues) console.log(`${i.level}\t${i.rule}\t${i.path}\t${i.detail}`)
const count = (l) => issues.filter((i) => i.level === l).length
console.log(`\n${paths.length} pages, ${count('ERROR')} errors, ${count('WARN')} warnings, ${count('INFO')} notes`)
if (jsonOut) (await import('node:fs')).writeFileSync(jsonOut, JSON.stringify({ pages: Object.fromEntries(Object.entries(pages).map(([k, p]) => [k, { title: p.title, desc: p.desc, h1: p.heads.find(([t]) => t === 'h1')?.[1], h2: p.heads.filter(([t]) => t === 'h2').map(([, h]) => h), words: p.words, inbound: [...(inbound[k] || [])], out: [...new Set(p.mainLinks.map((l) => internal(l.href)).filter(Boolean))] }])), issues }, null, 1))
process.exit(count('ERROR') ? 1 : 0)
