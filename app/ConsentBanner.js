'use client'

import { useEffect, useState } from 'react'
import { OPEN_EVENT, readChoice, saveChoice, dropAnalyticsCookies, loadAhrefs } from './lib-consent'

const COPY = {
  es: {
    text: 'Digital Valencia (BeTranslated SL) usa Google Analytics (con cookies) y Ahrefs Web Analytics para saber cómo se usa el sitio. Solo se activan si los aceptas.',
    accept: 'Aceptar',
    reject: 'Rechazar',
    more: 'Política de cookies',
    href: '/politica-de-cookies/',
  },
  en: {
    text: 'Digital Valencia (BeTranslated SL) uses Google Analytics (with cookies) and Ahrefs Web Analytics to see how the site is used. They are only switched on if you accept.',
    accept: 'Accept',
    reject: 'Reject',
    more: 'Cookie policy',
    href: '/en/cookie-policy/',
  },
  va: {
    text: 'Fem servir cookies d\u2019anàlisi per entendre com s\u2019utilitza el lloc. Pots acceptar-les o rebutjar-les.',
    accept: 'Acceptar',
    reject: 'Rebutjar',
    more: 'Política de cookies',
    href: '/politica-de-cookies/',
  },
}

function updateConsent(granted) {
  window.dataLayer = window.dataLayer || [] // GA script may be absent (no measurement ID, blocked)
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments)
    }
  window.gtag('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied',
  })
  if (granted) {
    window.loadAnalytics?.() // Google Analytics is downloaded only now (app/GoogleAnalytics.js)
    loadAhrefs()
  } else dropAnalyticsCookies()
}

// lang: 'es' | 'en' | 'va', defaults to 'es' until real i18n routing exists (RFC 0001 #7)
export default function ConsentBanner({ lang = 'es' }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const existing = readChoice()
    if (existing) updateConsent(existing === 'granted')
    else setVisible(true)
    const reopen = () => setVisible(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  const choose = (granted) => {
    saveChoice(granted ? 'granted' : 'denied')
    updateConsent(granted)
    setVisible(false)
    if (!granted && window.ahrefsLoaded) window.location.reload() // consent withdrawn: unload Ahrefs
  }

  if (!visible) return null

  const t = COPY[lang] || COPY.es

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '1rem',
        padding: '1rem 1.5rem',
        background: 'var(--primary)',
        color: 'var(--on-primary)',
        borderTop: '1px solid var(--primary-container)',
        fontSize: '0.9rem',
      }}
    >
      <p style={{ margin: 0, flex: '1 1 300px' }}>
        {t.text}{' '}
        <a href={t.href} style={{ color: 'var(--on-primary)', textDecoration: 'underline' }}>{t.more}</a>
      </p>
      {/* Same size and style for both: refusing must be as easy as accepting */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {[[false, t.reject], [true, t.accept]].map(([granted, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => choose(granted)}
            style={{ minWidth: 120, minHeight: 44, padding: '0.5rem 1rem', background: 'var(--cta-bg)', color: 'var(--cta-text)', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
