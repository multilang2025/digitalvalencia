'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

const SERVICES = [
  ['seo', 'SEO', 'Aparecer en Google y en las respuestas de IA'],
  ['web', 'Página web', 'Web nueva, rediseño o tienda online'],
  ['ads', 'Publicidad', 'Google Ads, Meta Ads, LinkedIn Ads'],
  ['redes', 'Redes sociales', 'Gestión de perfiles y contenidos'],
  ['analitica', 'Analítica', 'GA4, Tag Manager, cuadros de mando'],
  ['otro', 'Otro', 'Branding, IA, apps, consultoría…'],
]
const TIMING = ['Lo antes posible', 'En 1–3 meses', 'En 3–6 meses', 'Solo estoy mirando']
const STEPS = ['Servicio', 'Presupuesto', 'Contacto']
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'

export default function QuoteForm() {
  const params = useSearchParams()
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [data, setData] = useState({
    service: params.get('servicio') || '',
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
    if (step === 0 && !data.service) e.service = 'Elige un servicio para continuar.'
    if (step === 1 && !data.timing) e.timing = 'Indica cuándo quieres empezar.'
    if (step === 2) {
      if (!data.name.trim()) e.name = 'Escribe tu nombre.'
      if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = 'Escribe un correo válido.'
      if (!data.consent) e.consent = 'Necesitamos tu consentimiento para enviarte presupuestos.'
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
        <h2>¡Gracias, {data.name.split(' ')[0]}!</h2>
        <p className="lead" style={{ margin: '0 auto' }}>
          En un despliegue real te escribiríamos a {data.email} en 48 horas con hasta 3 presupuestos.
        </p>
        <p className="small muted" style={{ margin: '0 auto' }}>
          Prototipo: este formulario todavía no envía ni guarda ningún dato.
        </p>
        <div><Link href="/" className="btn btn-primary">Volver al inicio</Link></div>
      </div>
    )
  }

  return (
    <form className="card stack" style={{ padding: 32 }} onSubmit={next} noValidate>
      <div>
        <div className="row between small" style={{ marginBottom: 8 }}>
          <strong>Paso {step + 1} de 3: {STEPS[step]}</strong>
          <span className="muted">{Math.round(((step + 1) / 3) * 100)} %</span>
        </div>
        <div className="progress" aria-hidden="true"><div style={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
      </div>

      {step === 0 && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="title-md" style={{ marginBottom: 16 }}>¿Qué necesitas?</legend>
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
            <label htmlFor="budget">Presupuesto aproximado: <span className="num">{data.budget >= 20000 ? 'más de 20.000 €' : fmt(data.budget)}</span></label>
            <input id="budget" type="range" min="300" max="20000" step="100" value={data.budget} onChange={(e) => set('budget', Number(e.target.value))} />
            <div className="row between small muted num"><span>300 €</span><span>20.000 € o más</span></div>
          </div>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="title-md" style={{ marginBottom: 12 }}>¿Cuándo quieres empezar?</legend>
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
              <label htmlFor="name">Nombre</label>
              <input id="name" className="input" autoComplete="name" value={data.name} aria-invalid={!!errors.name} onChange={(e) => set('name', e.target.value)} />
              {errors.name && <span className="error-text" role="alert">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">Correo electrónico</label>
              <input id="email" type="email" className="input" autoComplete="email" value={data.email} aria-invalid={!!errors.email} onChange={(e) => set('email', e.target.value)} />
              {errors.email && <span className="error-text" role="alert">{errors.email}</span>}
            </div>
          </div>
          <div className="field">
            <label htmlFor="company">Empresa (opcional)</label>
            <input id="company" className="input" autoComplete="organization" value={data.company} onChange={(e) => set('company', e.target.value)} />
          </div>
          <label className="row small" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', minHeight: 44 }}>
            <input type="checkbox" checked={data.consent} onChange={(e) => set('consent', e.target.checked)} style={{ width: 20, height: 20, marginTop: 2 }} />
            <span>Acepto que Digital Valencia (BeTranslated SL) use mis datos para responder a mi solicitud y enviarme un presupuesto, según la política de privacidad.</span>
          </label>
          {errors.consent && <p className="error-text" role="alert">{errors.consent}</p>}
        </div>
      )}

      <div className="row between">
        {step > 0 ? (
          <button type="button" className="btn btn-outline" onClick={() => { setErrors({}); setStep(step - 1) }}>Atrás</button>
        ) : <span />}
        <button type="submit" className="btn btn-primary">{step < 2 ? 'Siguiente' : 'Enviar solicitud'}</button>
      </div>
    </form>
  )
}
