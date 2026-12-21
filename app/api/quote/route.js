// Quote form -> WhatsApp message to the team, through Kapso (https://kapso.com, WhatsApp Cloud API).
// Setup and template: docs/13-kapso-whatsapp.md. Never log the body: it is personal data.
const TEMPLATE = 'nuevo_presupuesto_web' // docs/kapso/template-nuevo-presupuesto.json
const SERVICES = {
  seo: 'SEO', web: 'Página web', ads: 'Publicidad', redes: 'Redes sociales', analitica: 'Analítica',
  ia: 'IA y automatización', software: 'Software a medida', odoo: 'Odoo', otro: 'Otro',
}

// Each template message costs money: cap them. Over the cap the form offers WhatsApp or email instead.
const MAX_PER_HOUR = 20
let sent = []

// Template variables cannot hold line breaks, tabs or long runs of spaces, nor be empty.
const clean = (v, max) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '')
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

export async function POST(request) {
  let body
  try { body = await request.json() } catch { body = null }
  if (!body || typeof body !== 'object') return reply(400, { ok: false })
  if (body.website) return reply(200, { ok: true }) // honeypot: only bots fill it in

  const budget = Number(body.budget)
  const lead = {
    nombre: clean(body.name, 80),
    email: clean(body.email, 120),
    empresa: clean(body.company, 80) || 'Sin indicar',
    servicio: Object.hasOwn(SERVICES, body.service) ? SERVICES[body.service] : '',
    presupuesto: budget >= 20000 ? '20.000 € o más' : `${budget} €`,
    plazo: clean(body.timing, 40),
    idioma: body.lang === 'en' ? 'inglés' : 'español',
  }
  const valid = lead.nombre && lead.servicio && lead.plazo && body.consent === true &&
    /^\S+@\S+\.\S+$/.test(lead.email) && budget >= 300 && budget <= 20000
  if (!valid) return reply(400, { ok: false })

  const { KAPSO_API_KEY, KAPSO_PHONE_NUMBER_ID, KAPSO_LEADS_TO } = process.env
  if (!KAPSO_API_KEY || !KAPSO_PHONE_NUMBER_ID || !KAPSO_LEADS_TO) return reply(503, { ok: false })

  const now = Date.now()
  sent = sent.filter((t) => now - t < 3600000)
  if (sent.length >= MAX_PER_HOUR) return reply(429, { ok: false })
  sent.push(now)

  try {
    const res = await fetch(`https://api.kapso.ai/meta/whatsapp/v24.0/${KAPSO_PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': KAPSO_API_KEY },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: KAPSO_LEADS_TO,
        type: 'template',
        template: {
          name: TEMPLATE,
          language: { code: 'es' },
          components: [{
            type: 'body',
            parameters: Object.entries(lead).map(([parameter_name, text]) => ({ type: 'text', parameter_name, text })),
          }],
        },
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (res.ok) return reply(200, { ok: true })
    console.error('Kapso rejected a quote request, status', res.status)
  } catch (e) {
    console.error('Kapso could not be reached:', e.name)
  }
  return reply(502, { ok: false })
}
