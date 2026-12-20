'use client'

import { useState } from 'react'
import { Icon } from '../../components/ui'

const MONTHS = { '2027-01': 'Enero', '2027-02': 'Febrero', '2027-03': 'Marzo' }

function calendarUrl(e) {
  const [y, m] = e.monthKey.split('-')
  const d = String(e.day).padStart(2, '0')
  const date = `${y}${m}${d}`
  const q = new URLSearchParams({ action: 'TEMPLATE', text: e.title, dates: `${date}/${date}`, location: e.venue })
  return `https://calendar.google.com/calendar/render?${q}`
}

export default function EventList({ events }) {
  const [month, setMonth] = useState(null)
  const [topic, setTopic] = useState(null)
  const topics = [...new Set(events.map((e) => e.topic))]
  const list = events.filter((e) => (!month || e.monthKey === month) && (!topic || e.topic === topic))

  return (
    <>
      <div className="stack" style={{ marginBottom: 24 }}>
        <div className="row" role="group" aria-label="Filtrar por mes">
          <span className="small muted" style={{ width: 50 }}>Mes</span>
          {Object.entries(MONTHS).map(([k, label]) => (
            <button key={k} type="button" className="chip" aria-pressed={month === k} onClick={() => setMonth(month === k ? null : k)}>{label}</button>
          ))}
        </div>
        <div className="row" role="group" aria-label="Filtrar por tema">
          <span className="small muted" style={{ width: 50 }}>Tema</span>
          {topics.map((t) => (
            <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => setTopic(topic === t ? null : t)}>{t}</button>
          ))}
        </div>
      </div>

      <p className="small muted" aria-live="polite">{list.length} eventos de ejemplo</p>
      <div className="stack">
        {list.map((e) => (
          <article key={e.title} className="card event">
            <div className="date-block">
              <div className="d num">{e.day}</div>
              <div className="m">{e.month.slice(0, 3)}</div>
            </div>
            <div>
              <div className="row" style={{ marginBottom: 6 }}>
                <span className="chip">{e.topic}</span>
                <span className={`badge ${e.free ? 'badge-verified' : 'badge-own'}`}>{e.free ? 'Gratis' : 'De pago'}</span>
              </div>
              <h2 style={{ fontSize: 24, lineHeight: '30px', margin: '0 0 4px' }}>{e.title}</h2>
              <p className="small muted row" style={{ margin: 0 }}><Icon name="pin" size={16} /> {e.venue}</p>
            </div>
            <a className="btn btn-outline" href={calendarUrl(e)} target="_blank" rel="noopener noreferrer">
              <Icon name="cal" size={18} /> Añadir al calendario
            </a>
          </article>
        ))}
        {!list.length && <p className="muted">No hay eventos con esos filtros.</p>}
      </div>
    </>
  )
}
