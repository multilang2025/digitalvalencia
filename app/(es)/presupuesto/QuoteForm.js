'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

const ES_SERVICES = [
  ['seo', 'SEO', 'Aparecer en Google y en las respuestas de IA'],
  ['web', 'Página web', 'Web nueva, rediseño o tienda online'],
  ['ads', 'Publicidad', 'Google Ads, Meta Ads, LinkedIn Ads'],
  ['redes', 'Redes sociales', 'Gestión de perfiles y contenidos'],
  ['analitica', 'Analítica', 'GA4, Tag Manager, cuadros de mando'],
  ['ia', 'IA y automatización', 'Consultoría de IA, automatización de procesos'],
  ['software', 'Software a medida', 'Aplicaciones web, herramientas internas, integraciones'],
  ['odoo', 'Odoo', 'Implantación o mantenimiento de Odoo'],
  ['otro', 'Otro', 'Branding, formación, otra consulta…'],
]
const ES_TIMING = ['Lo antes posible', 'En 1-3 meses', 'En 3-6 meses', 'Solo estoy mirando']
const ES_STEPS = ['Servicio', 'Presupuesto', 'Contacto']
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'

const EN = {
  services: [
    ['seo', 'SEO', 'Show up on Google and in AI answers'],
    ['web', 'Website', 'New site, redesign or online shop'],
    ['ads', 'Advertising', 'Google Ads, Meta Ads, LinkedIn Ads'],
    ['redes', 'Social media', 'Profile and content management'],
    ['analitica', 'Analytics', 'GA4, Tag Manager, dashboards'],
    ['ia', 'AI and automation', 'AI consulting, process automation'],
    ['software', 'Custom software', 'Web apps, internal tools, integrations'],
    ['odoo', 'Odoo', 'Odoo setup or maintenance'],
    ['otro', 'Other', 'Branding, training, any other enquiry…'],
  ],
  timing: ['As soon as possible', 'In 1-3 months', 'In 3-6 months', 'Just looking'],
  steps: ['Service', 'Budget', 'Contact'],
  t: {
    errService: 'Choose a service to continue.', errTiming: 'Tell us when you want to start.', errName: 'Enter your name.',
    errEmail: 'Enter a valid email.', errConsent: 'We need your consent to send you quotes.',
    thanks: 'Thank you', done: (e) => `In a live deployment we would write to ${e} within 48 hours.`,
    proto: 'Prototype: this form does not send or store any data yet.', home: 'Back to home', homeHref: '/en/',
    step: 'Step', of: 'of', need: 'What do you need?', budget: 'Approximate budget', over: 'over €20,000', min: '€300', max: '€20,000 or more',
    when: 'When do you want to start?', name: 'Name', email: 'Email', company: 'Company (optional)',
    consent: 'I agree that Digital Valencia (BeTranslated SL) may use my data to answer my request and send me a quote, according to the privacy policy.',
    back: 'Back', next: 'Next', send: 'Send request', fmt: (n) => '€' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
  },
}
const ES_T = {
  errService: 'Elige un servicio para continuar.', errTiming: 'Indica cuándo quieres empezar.', errName: 'Escribe tu nombre.',
  errEmail: 'Escribe un correo válido.', errConsent: 'Necesitamos tu consentimiento para enviarte presupuestos.',
  thanks: '¡Gracias', done: (e) => `En un despliegue real te escribiríamos a ${e} en 48 horas con hasta 3 presupuestos.`,
  proto: 'Prototipo: este formulario todavía no envía ni guarda ningún dato.', home: 'Volver al inicio', homeHref: '/',
  step: 'Paso', of: 'de', need: '¿Qué necesitas?', budget: 'Presupuesto aproximado', over: 'más de 20.000 €', min: '300 €', max: '20.000 € o más',
  when: '¿Cuándo quieres empezar?', name: 'Nombre', email: 'Correo electrónico', company: 'Empresa (opcional)',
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
  const [done, setDone] = useState(false)
  const [data, setData] = useState({
    service: params.get('servicio') || params.get('service') || '',
    budget: 1500,
    timing: '',
    name: '',
    email: '',
    company: '',
    consent: false,
  })
  const [errors, setErrors] = useState({})
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }))

  function validate() {
    const e = {}
    if (step === 0 && !data.service) e.service = T.errService
    if (step === 1 && !data.timing) e.timing = T.errTiming
    if (step === 2) {
      if (!data.name.trim()) e.name = T.errName
      if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = T.errEmail
      if (!data.consent) e.consent = T.errConsent
    }
    setErrors(e)
    return !Object.keys(e).length
  }

  function next(ev) {
    ev.preventDefault()
    if (!validate()) return
    if (step < 2) setStep(step + 1)
    else setDone(true) // Prototype: nothing is sent or stored yet.
  }

  if (done) {
    return (
      <div className="card stack" style={{ padding: 32, textAlign: 'center' }} role="status">
        <h2>{T.thanks}, {data.name.split(' ')[0]}!</h2>
        <p className="lead" style={{ margin: '0 auto' }}>
          {T.done(data.email)}
        </p>
        <p className="small muted" style={{ margin: '0 auto' }}>
          {T.proto}
        </p>
        <div><Link href={T.homeHref} className="btn btn-primary">{T.home}</Link></div>
      </div>
    )
  }

  return (
    <form className="card stack" style={{ padding: 32 }} onSubmit={next} noValidate>
      <div>
        <div className="row between small" style={{ marginBottom: 8 }}>
          <strong>{T.step} {step + 1} {T.of} 3: {STEPS[step]}</strong>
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
          <div className="field">
            <label htmlFor="budget">{T.budget}: <span className="num">{data.budget >= 20000 ? T.over : T.fmt(data.budget)}</span></label>
            <input id="budget" type="range" min="300" max="20000" step="100" value={data.budget} onChange={(e) => set('budget', Number(e.target.value))} />
            <div className="row between small muted num"><span>{T.min}</span><span>{T.max}</span></div>
          </div>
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
          <label className="row small" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', minHeight: 44 }}>
            <input type="checkbox" checked={data.consent} onChange={(e) => set('consent', e.target.checked)} style={{ width: 20, height: 20, marginTop: 2 }} />
            <span>{T.consent}</span>
          </label>
          {errors.consent && <p className="error-text" role="alert">{errors.consent}</p>}
        </div>
      )}

      <div className="row between">
        {step > 0 ? (
          <button type="button" className="btn btn-outline" onClick={() => { setErrors({}); setStep(step - 1) }}>{T.back}</button>
        ) : <span />}
        <button type="submit" className="btn btn-primary">{step < 2 ? T.next : T.send}</button>
      </div>
    </form>
  )
}
