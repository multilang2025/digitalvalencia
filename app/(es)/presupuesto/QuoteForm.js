'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { MessageCircle, Mail } from 'lucide-react'
import { OWNER } from '../../data/legal'

// Baked in at build time (Docker build arg). Without it the widget is skipped and the server does not require a token.
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

const ES_SERVICES = [
  ['auditoria', 'Auditoría gratuita', 'Revisión de 20 minutos de tu web, sin compromiso'],
  ['seo', 'SEO', 'Aparecer en Google y en las respuestas de IA'],
  ['web', 'Página web', 'Web nueva, rediseño o tienda online'],
  ['ads', 'Publicidad', 'Google Ads, Meta Ads, LinkedIn Ads'],
  ['redes', 'Redes sociales', 'Gestión de perfiles y contenidos'],
  ['analitica', 'Analítica', 'GA4, Tag Manager, cuadros de mando'],
  ['ia', 'IA y automatización', 'Consultoría de IA, automatización de procesos'],
  ['software', 'Software a medida', 'Aplicaciones web, herramientas internas, integraciones'],
  ['odoo', 'Odoo', 'Implantación o mantenimiento de Odoo'],
  ['traduccion', 'Traducción', 'Traducción jurada, profesional o de tu web'],
  ['otro', 'Otro', 'Branding, formación, otra consulta…'],
]
const ES_TIMING = ['Lo antes posible', 'En 1-3 meses', 'En 3-6 meses', 'Solo estoy mirando']
const ES_STEPS = ['Servicio', 'Presupuesto', 'Contacto']
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'

const EN = {
  services: [
    ['auditoria', 'Free audit', 'A 20-minute review of your website, no commitment'],
    ['seo', 'SEO', 'Show up on Google and in AI answers'],
    ['web', 'Website', 'New site, redesign or online shop'],
    ['ads', 'Advertising', 'Google Ads, Meta Ads, LinkedIn Ads'],
    ['redes', 'Social media', 'Profile and content management'],
    ['analitica', 'Analytics', 'GA4, Tag Manager, dashboards'],
    ['ia', 'AI and automation', 'AI consulting, process automation'],
    ['software', 'Custom software', 'Web apps, internal tools, integrations'],
    ['odoo', 'Odoo', 'Odoo setup or maintenance'],
    ['traduccion', 'Translation', 'Sworn, professional or website translation'],
    ['otro', 'Other', 'Branding, training, any other enquiry…'],
  ],
  timing: ['As soon as possible', 'In 1-3 months', 'In 3-6 months', 'Just looking'],
  steps: ['Service', 'Budget', 'Contact'],
  t: {
    errService: 'Choose a service to continue.', errTiming: 'Tell us when you want to start.', errName: 'Enter your name.',
    errEmail: 'Enter a valid email.', errConsent: 'We need your consent to send you quotes.', errCheck: 'Wait a moment for the security check to finish.',
    thanks: 'Thank you', done: (e) => `Your request has arrived. You will get the reply at ${e}.`,
    sending: 'Sending…', failTitle: 'One last step to send your request',
    fail: 'Your request is written and ready. Choose how to send it:', viaWa: 'Send by WhatsApp', viaMail: 'Send by email',
    subject: 'Quote request', intro: 'Hello, I would like a quote.', labels: ['Service', 'Budget', 'Start', 'Name', 'Email', 'Company', 'Message'], home: 'Back to home', homeHref: '/en/',
    step: 'Step', of: 'of', need: 'What do you need?', budget: 'Approximate budget', over: 'over €20,000', min: '€300', max: '€20,000 or more',
    when: 'When do you want to start?', name: 'Name', email: 'Email', company: 'Company (optional)', message: 'Tell us about your project (optional)', start: 'Start',
    consent: 'I agree that Digital Valencia (BeTranslated SL) may use my data to answer my request and send me a quote, according to the privacy policy.',
    back: 'Back', next: 'Next', send: 'Send request', fmt: (n) => '€' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
  },
}
const ES_T = {
  errService: 'Elige un servicio para continuar.', errTiming: 'Indica cuándo quieres empezar.', errName: 'Escribe tu nombre.',
  errEmail: 'Escribe un correo válido.', errConsent: 'Necesitamos tu consentimiento para enviarte presupuestos.', errCheck: 'Espera un momento a que termine la comprobación de seguridad.',
  thanks: '¡Gracias', done: (e) => `Tu solicitud ha llegado. Recibirás la respuesta en ${e}.`,
  sending: 'Enviando…', failTitle: 'Un último paso para enviar tu solicitud',
  fail: 'Tu solicitud está escrita y lista. Elige cómo enviarla:', viaWa: 'Enviar por WhatsApp', viaMail: 'Enviar por correo',
  subject: 'Solicitud de presupuesto', intro: 'Hola, quiero pedir un presupuesto.', labels: ['Servicio', 'Presupuesto', 'Inicio', 'Nombre', 'Correo', 'Empresa', 'Mensaje'], home: 'Volver al inicio', homeHref: '/',
  step: 'Paso', of: 'de', need: '¿Qué necesitas?', budget: 'Presupuesto aproximado', over: 'más de 20.000 €', min: '300 €', max: '20.000 € o más',
  when: '¿Cuándo quieres empezar?', name: 'Nombre', email: 'Correo electrónico', company: 'Empresa (opcional)', message: 'Cuéntanos tu proyecto (opcional)', start: 'Inicio',
  consent: 'Acepto que Digital Valencia (BeTranslated SL) use mis datos para responder a mi solicitud y enviarme un presupuesto, según la política de privacidad.',
  back: 'Atrás', next: 'Siguiente', send: 'Enviar solicitud', fmt,
}

export default function QuoteForm({ lang = 'es' }) {
  const en = lang === 'en'
  const T = en ? EN.t : ES_T
  const SERVICES = en ? EN.services : ES_SERVICES
  const TIMING = en ? EN.timing : ES_TIMING
  const STEPS = en ? EN.steps : ES_STEPS
  const params = useSearchParams()
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const [data, setData] = useState({
    service: params.get('servicio') || params.get('service') || '',
    budget: 1500,
    timing: '',
    name: '',
    email: '',
    company: '',
    message: '',
    consent: false,
    website: '', // honeypot, hidden from people
    turnstileToken: '',
  })
  const [errors, setErrors] = useState({})
  const audit = data.service === 'auditoria' // the free audit asks for no budget
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }))
  const widget = useRef(null)

  // The Cloudflare script (about 1.9 MB) loads only when the visitor reaches the contact step.
  useEffect(() => {
    const el = widget.current
    if (!TURNSTILE_SITE_KEY || step !== 2 || !el) return
    const render = () => window.turnstile.render(el, {
      sitekey: TURNSTILE_SITE_KEY,
      callback: (t) => set('turnstileToken', t),
      'expired-callback': () => set('turnstileToken', ''),
    })
    if (window.turnstile) return render()
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true
    s.onload = render
    document.head.appendChild(s)
  }, [step])

  function validate() {
    const e = {}
    if (step === 0 && !data.service) e.service = T.errService
    if (step === 1 && !data.timing) e.timing = T.errTiming
    if (step === 2) {
      if (!data.name.trim()) e.name = T.errName
      if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = T.errEmail
      if (!data.consent) e.consent = T.errConsent
      if (TURNSTILE_SITE_KEY && !data.turnstileToken) e.check = T.errCheck
    }
    setErrors(e)
    return !Object.keys(e).length
  }

  async function next(ev) {
    ev.preventDefault()
    if (status === 'sending' || !validate()) return
    if (step < 2) return setStep(step + 1)
    setStatus('sending')
    try {
      const res = await fetch('/api/quote/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, budget: audit ? null : data.budget, lang }),
      })
      setStatus(res.ok ? 'sent' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'failed') {
    // Not delivered: hand the visitor the same request, ready to send by WhatsApp or email.
    const service = SERVICES.find(([v]) => v === data.service)?.[1] || data.service
    const values = [service, !audit && (data.budget >= 20000 ? T.over : T.fmt(data.budget)), data.timing, data.name, data.email, data.company, data.message.trim()]
    const text = encodeURIComponent([T.intro, ...values.map((v, i) => v && `${T.labels[i]}: ${v}`).filter(Boolean)].join('\n'))
    return (
      <div className="card stack" style={{ padding: 32, textAlign: 'center' }} role="status">
        <h2>{T.failTitle}</h2>
        <p className="lead" style={{ margin: '0 auto' }}>{T.fail}</p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <a href={`${OWNER.whatsappHref}?text=${text}`} target="_blank" rel="noopener noreferrer" className="btn btn-accent"><MessageCircle size={18} aria-hidden="true" /><span>{T.viaWa}</span></a>
          <a href={`mailto:${OWNER.email}?subject=${encodeURIComponent(T.subject)}&body=${text}`} className="btn btn-outline"><Mail size={18} aria-hidden="true" /><span>{T.viaMail}</span></a>
        </div>
      </div>
    )
  }

  if (status === 'sent') {
    return (
      <div className="card stack" style={{ padding: 32, textAlign: 'center' }} role="status">
        <h2>{T.thanks}, {data.name.split(' ')[0]}!</h2>
        <p className="lead" style={{ margin: '0 auto' }}>
          {T.done(data.email)}
        </p>
        <div><Link href={T.homeHref} className="btn btn-primary">{T.home}</Link></div>
      </div>
    )
  }

  return (
    <form className="card stack" style={{ padding: 32 }} onSubmit={next} noValidate>
      <div>
        <div className="row between small" style={{ marginBottom: 8 }}>
          <strong>{T.step} {step + 1} {T.of} 3: {step === 1 && audit ? T.start : STEPS[step]}</strong>
          <span className="muted">{Math.round(((step + 1) / 3) * 100)} %</span>
        </div>
        <div className="progress" aria-hidden="true"><div style={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
      </div>

      {step === 0 && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="title-md" style={{ marginBottom: 16 }}>{T.need}</legend>
          <div className="grid grid-3">
            {SERVICES.map(([v, t, d]) => (
              <button key={v} type="button" className="card select-card" aria-pressed={data.service === v} onClick={() => set('service', v)}>
                <span className="title-md" style={{ display: 'block' }}>{t}</span>
                <span className="small muted">{d}</span>
              </button>
            ))}
          </div>
          {errors.service && <p className="error-text" role="alert">{errors.service}</p>}
        </fieldset>
      )}

      {step === 1 && (
        <div className="stack">
          {!audit && <div className="field">
            <label htmlFor="budget">{T.budget}: <span className="num">{data.budget >= 20000 ? T.over : T.fmt(data.budget)}</span></label>
            <input id="budget" type="range" min="300" max="20000" step="100" value={data.budget} onChange={(e) => set('budget', Number(e.target.value))} />
            <div className="row between small muted num"><span>{T.min}</span><span>{T.max}</span></div>
          </div>}
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="title-md" style={{ marginBottom: 12 }}>{T.when}</legend>
            <div className="row">
              {TIMING.map((t) => (
                <button key={t} type="button" className="chip" aria-pressed={data.timing === t} onClick={() => set('timing', t)}>{t}</button>
              ))}
            </div>
            {errors.timing && <p className="error-text" role="alert">{errors.timing}</p>}
          </fieldset>
        </div>
      )}

      {step === 2 && (
        <div className="stack">
          <div className="grid grid-2">
            <div className="field">
              <label htmlFor="name">{T.name}</label>
              <input id="name" className="input" autoComplete="name" value={data.name} aria-invalid={!!errors.name} onChange={(e) => set('name', e.target.value)} />
              {errors.name && <span className="error-text" role="alert">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">{T.email}</label>
              <input id="email" type="email" className="input" autoComplete="email" value={data.email} aria-invalid={!!errors.email} onChange={(e) => set('email', e.target.value)} />
              {errors.email && <span className="error-text" role="alert">{errors.email}</span>}
            </div>
          </div>
          <div className="field">
            <label htmlFor="company">{T.company}</label>
            <input id="company" className="input" autoComplete="organization" value={data.company} onChange={(e) => set('company', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="message">{T.message}</label>
            <textarea id="message" className="input" rows={4} maxLength={2000} value={data.message} onChange={(e) => set('message', e.target.value)} style={{ height: 'auto', resize: 'vertical' }} />
          </div>
          <input type="text" name="website" value={data.website} onChange={(e) => set('website', e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1 }} />
          <label className="row small" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', minHeight: 44 }}>
            <input type="checkbox" checked={data.consent} onChange={(e) => set('consent', e.target.checked)} style={{ width: 20, height: 20, marginTop: 2 }} />
            <span>{T.consent}</span>
          </label>
          {errors.consent && <p className="error-text" role="alert">{errors.consent}</p>}
          <div ref={widget} />
          {errors.check && <p className="error-text" role="alert">{errors.check}</p>}
        </div>
      )}

      <div className="row between">
        {step > 0 ? (
          <button type="button" className="btn btn-outline" onClick={() => { setErrors({}); setStep(step - 1) }}>{T.back}</button>
        ) : <span />}
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>{step < 2 ? T.next : status === 'sending' ? T.sending : T.send}</button>
      </div>
    </form>
  )
}
