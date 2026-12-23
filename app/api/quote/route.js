// Quote form -> own table, public.consultations (same pipeline as ValenciaMove: dashboard + Slack card), Resend emails and, when set, a Kapso WhatsApp message.
// Same pattern as btvibe-nl app/api/contact, over plain fetch. Env-gated: setup in docs/13-quote-form.md and docs/13-kapso-whatsapp.md.
// Never log the body: it is personal data.
import { CONFIRMATION } from '../../data/quote-email'

const TEMPLATE = 'nuevo_presupuesto_web' // docs/kapso/template-nuevo-presupuesto.json
const SERVICES = {
  seo: 'SEO', web: 'Página web', ads: 'Publicidad', redes: 'Redes sociales', analitica: 'Analítica',
  ia: 'IA y automatización', software: 'Software a medida', odoo: 'Odoo', otro: 'Otro',
}
const TABLE = 'digitalvalencia_quote_submissions'
const RATE_WINDOW_MIN = 10
const RATE_MAX_PER_IP = 5

// Each Kapso template message costs money: cap them. Over the cap the lead is still stored and emailed.
const KAPSO_MAX_PER_HOUR = 20
let kapsoSent = []

const clean = (v, max) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '')
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
const clientIp = (req) => req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',')[0].trim() || null

// PostgREST over fetch. `schema` selects ops via the profile headers; table paths stay as given.
async function sb(path, { method = 'GET', schema, body, prefer } = {}) {
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env
  const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }
  if (schema) headers[method === 'GET' || method === 'HEAD' ? 'Accept-Profile' : 'Content-Profile'] = schema
  if (prefer) headers.Prefer = prefer
  const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${path}`, {
    method, headers, body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(8000),
  })
  if (!res.ok) throw new Error(`supabase ${res.status}`)
  return res
}
async function count(path, schema) {
  const res = await sb(path, { method: 'HEAD', schema, prefer: 'count=exact' })
  return Number(res.headers.get('content-range')?.split('/')[1]) || 0
}

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(8000),
    })
    return (await res.json()).success === true
  } catch {
    return true // a Cloudflare outage must not block every lead
  }
}


async function sendEmail(payload) {
  const key = process.env.RESEND_API_KEY
  if (!key) return
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.FROM_EMAIL, ...payload }),
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) console.error('resend rejected an email, status', res.status)
  } catch (e) {
    console.error('resend could not be reached:', e.name)
  }
}

async function sendEmails(ref, lead) {
  const rows = [['Referencia', ref], ['Nombre', lead.name], ['Correo', lead.email], ['Empresa', lead.company], ['Servicio', lead.service],
    ['Presupuesto', lead.budget], ['Inicio', lead.timing], ['Idioma', lead.lang]]
  await sendEmail({
    to: process.env.NOTIFY_EMAIL || 'hello@digitalvalencia.com',
    reply_to: lead.email,
    subject: `${ref} · Nueva solicitud de presupuesto (${lead.name})`,
    html: `<table>${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${esc(v)}</td></tr>`).join('')}</table>`,
  })
  const c = CONFIRMATION[lead.lang]
  await sendEmail({
    to: lead.email,
    subject: c.subject(ref),
    html: `<p>${c.hello(esc(lead.name))}</p>${c.lines(esc(ref)).map((l) => `<p>${l}</p>`).join('')}<p>${c.bye}</p>`,
  })
}

// Same pipeline as ValenciaMove: one row in public.consultations. Its AFTER INSERT trigger posts the single
// Slack card (slack-lead-notifier) and the dashboard reads it; nothing here posts to Slack itself.
// Returns false when skipped (email already marked spam) or the insert failed.
async function mirrorToConsultations(lead) {
  if (process.env.LEADS_DASHBOARD === 'off') return false
  try { // an email already marked spam is dropped silently; the visitor still sees success
    if (await count(`consultations?select=id&email=eq.${encodeURIComponent(lead.email)}&type=eq.spam&limit=1`)) return false
  } catch (e) {
    console.error('spam-email lookup failed (failing open)', e.message)
  }
  let ref
  try {
    const res = await sb('consultations', { method: 'POST', prefer: 'return=representation', body: {
      name: lead.name, email: lead.email, whatsapp: '', topic: 'digital-quote', locale: lead.lang,
      submitted_at: new Date().toISOString(), status: 'Open', reply_status: 'Not Replied', source: 'form',
      public_comment: `[Digital Valencia quote] Servicio: ${lead.service} | Presupuesto: ${lead.budget} | Inicio: ${lead.timing} | Empresa: ${lead.company}`.slice(0, 1000),
    } })
    ref = (await res.json())?.[0]?.referral_code
  } catch (e) {
    console.error('consultations insert failed', e.message)
    return false
  }
  await sendEmails(ref || 'RFI pending', lead)
  return true
}

async function sendKapso(lead) {
  const { KAPSO_API_KEY, KAPSO_PHONE_NUMBER_ID, KAPSO_LEADS_TO } = process.env
  if (!KAPSO_API_KEY || !KAPSO_PHONE_NUMBER_ID || !KAPSO_LEADS_TO) return false
  const now = Date.now()
  kapsoSent = kapsoSent.filter((t) => now - t < 3600000)
  if (kapsoSent.length >= KAPSO_MAX_PER_HOUR) return false
  kapsoSent.push(now)
  // Template variables cannot be empty.
  const vars = { nombre: lead.name, email: lead.email, empresa: lead.company || 'Sin indicar', servicio: lead.service,
    presupuesto: lead.budget, plazo: lead.timing, idioma: lead.lang === 'en' ? 'inglés' : 'español' }
  try {
    const res = await fetch(`https://api.kapso.ai/meta/whatsapp/v24.0/${KAPSO_PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': KAPSO_API_KEY },
      body: JSON.stringify({
        messaging_product: 'whatsapp', to: KAPSO_LEADS_TO, type: 'template',
        template: { name: TEMPLATE, language: { code: 'es' }, components: [{ type: 'body',
          parameters: Object.entries(vars).map(([parameter_name, text]) => ({ type: 'text', parameter_name, text })) }] },
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) console.error('Kapso rejected a quote request, status', res.status)
    return res.ok
  } catch (e) {
    console.error('Kapso could not be reached:', e.name)
    return false
  }
}

export async function POST(request) {
  let body
  try { body = await request.json() } catch { body = null }
  if (!body || typeof body !== 'object') return reply(400, { ok: false })
  if (body.website) return reply(200, { ok: true }) // honeypot: only bots fill it in

  const budget = Number(body.budget)
  const lang = body.lang === 'en' ? 'en' : 'es'
  const lead = {
    name: clean(body.name, 80),
    email: clean(body.email, 120).toLowerCase(),
    company: clean(body.company, 80) || 'Sin indicar',
    service: Object.hasOwn(SERVICES, body.service) ? SERVICES[body.service] : '',
    budget: budget >= 20000 ? '20.000 € o más' : `${budget} €`,
    timing: clean(body.timing, 40),
    lang,
  }
  const valid = lead.name && lead.service && lead.timing && body.consent === true &&
    /^\S+@\S+\.\S+$/.test(lead.email) && budget >= 300 && budget <= 20000
  if (!valid) return reply(400, { ok: false })

  const ip = clientIp(request)
  if (!(await verifyTurnstile(body.turnstileToken, ip))) return reply(400, { ok: false, error: 'spam_check_failed' })

  const stored = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
  let saved = false
  let mirrored = false
  if (stored) {
    try { // best-effort: a count failure never blocks a genuine visitor
      const since = new Date(Date.now() - RATE_WINDOW_MIN * 60000).toISOString()
      if (ip && (await count(`${TABLE}?select=id&ip=eq.${encodeURIComponent(ip)}&received_at=gte.${encodeURIComponent(since)}`)) >= RATE_MAX_PER_IP) {
        return reply(429, { ok: false, error: 'rate_limited' })
      }
    } catch (e) {
      console.error('rate limit check failed', e.message)
    }
    try {
      await sb(TABLE, { method: 'POST', prefer: 'return=minimal', body: {
        locale: lang, name: lead.name, email: lead.email, company: lead.company === 'Sin indicar' ? null : lead.company,
        service: body.service, budget, timing: lead.timing, consent: true, ip,
        details: { service_label: lead.service },
      } })
      saved = true
    } catch (e) {
      console.error('quote insert failed', e.message)
    }
    mirrored = await mirrorToConsultations(lead)
  }
  const whatsapp = await sendKapso(lead)

  // Stored or delivered nowhere: report failure so the form offers WhatsApp or email instead of a false success.
  if (!saved && !mirrored && !whatsapp) return reply(stored ? 502 : 503, { ok: false })
  return reply(200, { ok: true })
}
