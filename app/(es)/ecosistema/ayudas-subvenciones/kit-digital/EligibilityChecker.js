'use client'

import { useState } from 'react'

const QUESTIONS = [
  { id: 'type', q: '¿Qué eres?', options: [['pyme', 'Pyme'], ['autonomo', 'Autónomo'], ['grande', 'Gran empresa (250+)']] },
  { id: 'size', q: '¿Cuántos empleados tienes?', options: [['0-2', '0–2'], ['3-9', '3–9'], ['10-49', '10–49'], ['50-99', '50–99'], ['100-249', '100–249']] },
  { id: 'debts', q: '¿Estás al corriente con Hacienda y la Seguridad Social?', options: [['si', 'Sí'], ['no', 'No']] },
]

const AMOUNT = { '0-2': '2.000 €', '3-9': '6.000 €', '10-49': '12.000 €', '50-99': '25.000 €', '100-249': '29.000 €' }

function result(a) {
  if (a.type === 'grande') return { ok: false, text: 'El Kit Digital es para pymes y autónomos: una gran empresa no puede pedirlo.' }
  if (a.debts === 'no') return { ok: false, text: 'Necesitas estar al corriente de pagos con Hacienda y la Seguridad Social para solicitarlo.' }
  if (a.type && a.size && a.debts) return { ok: true, text: `Probablemente puedes pedirlo. Bono orientativo: ${AMOUNT[a.size]}.` }
  return null
}

export default function EligibilityChecker() {
  const [a, setA] = useState({})
  const r = result(a)
  return (
    <div className="card stack" style={{ padding: 32 }}>
      <h2 style={{ marginBottom: 0 }}>¿Puedo pedir el Kit Digital?</h2>
      {QUESTIONS.map((q) => (
        <div key={q.id} role="group" aria-label={q.q}>
          <p className="title-md">{q.q}</p>
          <div className="row">
            {q.options.map(([v, label]) => (
              <button key={v} type="button" className="chip" aria-pressed={a[q.id] === v} onClick={() => setA({ ...a, [q.id]: v })}>
                {label}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div aria-live="polite">
        {r && (
          <div className="answer" style={{ margin: 0, borderLeftColor: r.ok ? 'var(--success)' : 'var(--error)' }}>
            <p><strong>{r.ok ? 'Resultado' : 'No cumples un requisito'}:</strong> {r.text}</p>
            <p className="small" style={{ opacity: 0.8 }}>Orientativo. Confirma con la convocatoria vigente en acelerapyme.gob.es.</p>
          </div>
        )}
      </div>
    </div>
  )
}
