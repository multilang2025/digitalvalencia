// Quote form -> own table, shared ops.leads (BT-Digital dashboard + Slack card), Resend emails and, when set, a Kapso WhatsApp message.
// Same pattern as btvibe-nl app/api/contact, over plain fetch. Env-gated: setup in docs/13-quote-form.md and docs/13-kapso-whatsapp.md.
// Never log the body: it is personal data.
import { randomUUID } from 'node:crypto'
import { CONFIRMATION } from '../../data/quote-email'

const TEMPLATE = 'nuevo_presupuesto_web' // docs/kapso/template-nuevo-presupuesto.json
const SERVICES = {
  seo: 'SEO', web: 'Página web', ads: 'Publicidad', redes: 'Redes sociales', analitica: 'Analítica',
  ia: 'IA y automatización', software: 'Software a medida', odoo: 'Odoo', otro: 'Otro',
}
const TABLE = 'digitalvalencia_quote_submissions'
const RATE_WINDOW_MIN = 10
const RATE_MAX_PER_IP = 5
const DASHBOARD_ORIGIN = 'https://betranslated.com'
const ASSIGNEES = ['Mike', 'Caridad', 'Elena', 'Anna', 'Maral', 'Suzy', 'Thijs', 'Other'] // ops.leads leads_admin_assignee_check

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

// Mirrors BT-Digital lib/leads/quote-reference.ts: BT + MMDDYYYY + today's ops.leads count + type letter + site code.
async function quoteReference() {
  const d = new Date()
  d.setUTCHours(0, 0, 0, 0)
  const stamp = `${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}${d.getUTCFullYear()}`
  let n
  try {
    n = String((await count(`leads?select=id&created_at=gte.${encodeURIComponent(d.toISOString())}`, 'ops')) + 1).padStart(3, '0')
  } catch {
    const now = new Date()
    n = `X${String(now.getUTCHours()).padStart(2, '0')}${String(now.getUTCMinutes()).padStart(2, '0')}`
  }
  return `BT${stamp}-${n}-D-DV`
}

function slackBlocks(leadId, ref, lead) {
  const field = (k, v) => ({ type: 'mrkdwn', text: `*${k}:*\n${esc(v)}` })
  return [
    { type: 'header', text: { type: 'plain_text', text: `${ref} · Digital quote: ${lead.name}` } },
    { type: 'section', fields: [
      field('Name', lead.name), field('Email', lead.email), field('Service', lead.service), field('Budget', lead.budget),
      field('Start', lead.timing), field('Company', lead.company), field('Locale', lead.lang.toUpperCase()), field('Site', 'digitalvalencia'),
    ] },
    { type: 'section', text: { type: 'mrkdwn', text: '*Account Manager:* -' } },
    // Same block and action ids as btvibe-nl: BT-Digital's Slack interactions handler owns them.
    { type: 'actions', block_id: `lead_assignment_picker:${leadId}`, elements: [
      { type: 'static_select', action_id: 'lead_assignment_pick', placeholder: { type: 'plain_text', text: '-' },
        options: ASSIGNEES.map((n) => ({ text: { type: 'plain_text', text: n }, value: n })) },
      { type: 'button', text: { type: 'plain_text', text: 'Not replied' }, action_id: 'lead_toggle_reply_status', value: leadId },
      { type: 'button', text: { type: 'plain_text', text: 'Send to Services Providers' }, action_id: 'lead_send_to_services', value: leadId },
      { type: 'button', text: { type: 'plain_text', text: 'Send to Spam' }, style: 'danger', action_id: 'lead_mark_spam', value: leadId,
        confirm: { title: { type: 'plain_text', text: 'Send to Spam?' }, text: { type: 'plain_text', text: 'This marks the lead as spam. It can be reverted from the dashboard or Slack.' },
          confirm: { type: 'plain_text', text: 'Send to Spam' }, deny: { type: 'plain_text', text: 'Cancel' } } },
    ] },
    { type: 'context', elements: [{ type: 'mrkdwn', text: `Source: digitalvalencia.com quote form · <${DASHBOARD_ORIGIN}/digital/admin/leads/${leadId}|Open lead profile>` }] },
  ]
}

async function postToSlack(leadId, ref, lead) {
  const { SLACK_BOT_TOKEN: token, SLACK_LEADS_CHANNEL_ID: channel } = process.env
  if (!token || !channel) return
  try {
    const res = await fetch('https://slack.com/api/chat.postMessage', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ channel, text: `${ref} · New digital quote from ${lead.name} [${lead.lang.toUpperCase()}]`, blocks: slackBlocks(leadId, ref, lead) }),
      signal: AbortSignal.timeout(8000),
    })
    const json = await res.json()
    if (!json.ok) return console.error('slack post failed', json.error)
    // Lets BT-Digital's message-sync job find and update this card later.
    await sb(`leads?id=eq.${leadId}`, { method: 'PATCH', schema: 'ops', body: { slack_lead_channel_id: channel, slack_lead_message_ts: json.ts } })
  } catch (e) {
    console.error('slack post threw', e.name)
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

// Mirrors the lead into ops.leads (dashboard + Slack + emails). False when skipped (spam email) or the insert failed.
async function mirrorToOpsLeads(lead) {
  if (process.env.LEADS_DASHBOARD === 'off') return false
  try {
    // bt-shared#11: an email already marked spam on ops.leads is dropped silently; the visitor still sees success.
    if (await count(`leads?select=id&email=eq.${encodeURIComponent(lead.email)}&status=eq.spam&limit=1`, 'ops')) return false
  } catch (e) {
    console.error('spam-email lookup failed (failing open)', e.message)
  }
  const leadId = randomUUID()
  const ref = await quoteReference()
  try {
    await sb('leads', { method: 'POST', schema: 'ops', prefer: 'return=minimal', body: {
      id: leadId, name: lead.name, email: lead.email, source: 'quote', quote_type: 'digital', locale: lead.lang,
      message: `Servicio: ${lead.service} | Presupuesto: ${lead.budget} | Inicio: ${lead.timing} | Empresa: ${lead.company}`,
      utm_source: 'digitalvalencia', utm_medium: 'digitalvalencia-site', quote_reference: ref,
    } })
  } catch (e) {
    console.error('ops.leads insert failed', e.message)
    return false
  }
  await postToSlack(leadId, ref, lead)
  await sendEmails(ref, lead)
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
    mirrored = await mirrorToOpsLeads(lead)
  }
  const whatsapp = await sendKapso(lead)

  // Stored or delivered nowhere: report failure so the form offers WhatsApp or email instead of a false success.
  if (!saved && !mirrored && !whatsapp) return reply(stored ? 502 : 503, { ok: false })
  return reply(200, { ok: true })
}
