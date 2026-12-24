// Password-protected page with the competitor backlink list: /api/privado/enlaces/ (add ?format=csv to download it).
// No data lives here: this repo is public. The list is read at request time from digitalvalencia_private_docs.
// It must stay under /api/: the Cloudflare rule that caches HTML for everyone skips /api/* only.
import { createHash, timingSafeEqual } from 'node:crypto'

export const dynamic = 'force-dynamic'

const HEADERS = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY' }
const MIN_PASSWORD = 16 // a shorter one counts as "not configured"
const FAIL_WINDOW = 10 * 60 * 1000
const FAIL_MAX = 10
const fails = new Map() // ip -> [count, window start]

const text = (status, body, extra) => new Response(body, { status, headers: { ...HEADERS, 'Content-Type': 'text/plain; charset=utf-8', ...extra } })
const sha = (s) => createHash('sha256').update(s).digest()
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function sentPassword(req) {
  const [scheme, value] = (req.headers.get('authorization') || '').split(' ')
  if (scheme.toLowerCase() !== 'basic' || !value) return null
  const pair = Buffer.from(value, 'base64').toString('utf8')
  return pair.slice(pair.indexOf(':') + 1) // any user name works
}

async function load() {
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env
  const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/digitalvalencia_private_docs?slug=eq.backlinks&select=data`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: 'no-store', signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`supabase ${res.status}`)
  return (await res.json())[0]?.data
}

export async function GET(req) {
  const expected = process.env.PRIVATE_PAGE_PASSWORD || ''
  if (expected.length < MIN_PASSWORD || !process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return text(503, 'Not configured yet.')

  const ip = req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const now = Date.now()
  for (const [k, [, start]] of fails) if (now - start > FAIL_WINDOW) fails.delete(k)
  if ((fails.get(ip)?.[0] || 0) >= FAIL_MAX) return text(429, 'Too many attempts. Try again later.')

  const sent = sentPassword(req)
  if (sent === null || !timingSafeEqual(sha(sent), sha(expected))) {
    if (sent !== null) fails.set(ip, [(fails.get(ip)?.[0] || 0) + 1, fails.get(ip)?.[1] || now])
    return text(401, 'Password needed.', { 'WWW-Authenticate': 'Basic realm="Digital Valencia", charset="UTF-8"' })
  }

  let data
  try {
    data = await load()
  } catch (e) {
    console.error('private backlinks could not be read:', e.message)
  }
  if (!data) return text(502, 'The list could not be loaded.')

  if (new URL(req.url).searchParams.get('format') === 'csv') {
    const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const lines = [['priority', 'type', 'domain', 'DR', 'competitors', 'who', 'links'], ...data.links.map((l) => [l.p, l.c, l.d, l.dr, l.n, l.w.join(' '), l.l])]
    return text(200, '\uFEFF' + lines.map((r) => r.map(cell).join(',')).join('\r\n'), {
      'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="competitor-backlinks.csv"',
    })
  }
  return new Response(page(data), { headers: { ...HEADERS, 'Content-Type': 'text/html; charset=utf-8' } })
}

function page({ updated, competitors, links }) {
  const priorities = [...new Set(links.map((l) => l.p))]
  const types = [...new Set(links.map((l) => l.c))].sort()
  const options = (list) => list.map((v) => `<option>${esc(v)}</option>`).join('')
  const site = (d) => `<a href="https://${esc(d)}" target="_blank" rel="noopener noreferrer nofollow">${esc(d)}</a>`
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Competitor backlinks (private)</title>
<style>
body{margin:0;font:15px/1.5 system-ui,sans-serif;color:#1b1b1f;background:#f7f7fa}main{max-width:1200px;margin:0 auto;padding:24px 16px}h1{font-size:28px;margin:0 0 4px}h2{font-size:20px;margin:32px 0 8px}
p{margin:0 0 12px;max-width:760px}.m{color:#55555f}.f{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0;align-items:center}input,select,.b{font:inherit;padding:8px 10px;border:1px solid #b9b9c4;border-radius:8px;background:#fff;color:inherit}.b{text-decoration:none}input{flex:1 1 200px}
.t{overflow-x:auto;border:1px solid #dcdce4;border-radius:10px;background:#fff}table{border-collapse:collapse;width:100%;min-width:760px}th,td{text-align:left;padding:8px 12px;border-bottom:1px solid #ececf2;vertical-align:top}th{font-size:13px;color:#55555f;background:#f0f0f5}.r{text-align:right}.w{font-size:13px;color:#55555f}a{color:#1a4fc4}
</style></head><body><main>
<h1>Competitor backlinks</h1>
<p class="m">Private. Source: Ahrefs, ${esc(updated)}. ${competitors.length} competitors measured, ${competitors.filter((c) => c.a).length} with their links listed, ${links.length} linking sites.</p>
<p>Only followed links from sites with a domain rating (DR) of 30 or more, without the ones Ahrefs marks as spam. Priority and type are a first sorting: check a site before you contact it.</p>
<h2>Sites that link to them</h2>
<div class="f"><input id="q" type="search" placeholder="Search a site or a competitor" aria-label="Search"><select id="p" aria-label="Priority"><option value="">All priorities</option>${options(priorities)}</select><select id="c" aria-label="Type"><option value="">All types</option>${options(types)}</select><a class="b" href="?format=csv">Download CSV</a><span class="m" id="n" role="status"></span></div>
<div class="t"><table id="l"><thead><tr><th>Priority</th><th>Site</th><th class="r">DR</th><th>Type</th><th class="r">Competitors</th><th>Who has it</th></tr></thead><tbody>
${links.map((l) => `<tr data-p="${esc(l.p)}" data-c="${esc(l.c)}"><td>${esc(l.p)}</td><td>${site(l.d)}</td><td class="r">${esc(l.dr)}</td><td>${esc(l.c)}</td><td class="r">${esc(l.n)}</td><td class="w">${esc(l.w.join(', '))}</td></tr>`).join('\n')}
</tbody></table></div>
<h2>Competitors</h2>
<p>"Listed" is the number of sites above that link to each one. A plus sign means the list stops at the 100 strongest.</p>
<div class="t"><table><thead><tr><th>Competitor</th><th class="r">DR</th><th class="r">Linking sites</th><th class="r">Followed</th><th class="r">Visits a month (est.)</th><th class="r">Listed</th></tr></thead><tbody>
${competitors.map((c) => `<tr><td>${site(c.d)}</td><td class="r">${esc(c.dr)}</td><td class="r">${esc(c.rd)}</td><td class="r">${esc(c.rdf)}</td><td class="r">${esc(c.t)}</td><td class="r">${c.a ? esc(c.k) + (c.cap ? '+' : '') : 'not pulled'}</td></tr>`).join('\n')}
</tbody></table></div>
</main><script>
const $=(i)=>document.getElementById(i),rows=[...document.querySelectorAll('#l tbody tr')];
function run(){const q=$('q').value.trim().toLowerCase(),p=$('p').value,c=$('c').value;let n=0;for(const r of rows){const ok=(!p||r.dataset.p===p)&&(!c||r.dataset.c===c)&&(!q||r.textContent.toLowerCase().includes(q));r.hidden=!ok;n+=ok}$('n').textContent=n+' sites'}
for(const i of ['q','p','c'])$(i).addEventListener('input',run);run()
</script></body></html>`
}
