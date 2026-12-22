'use client'

import { useEffect, useState } from 'react'

const COPY = {
  es: {
    text: 'Usamos cookies de análisis para entender cómo se usa el sitio. Puedes aceptarlas o rechazarlas.',
    accept: 'Aceptar',
    reject: 'Rechazar',
    more: 'Política de cookies',
    href: '/politica-de-cookies/',
  },
  en: {
    text: 'We use analytics cookies to understand how the site is used. You can accept or reject them.',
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
  if (granted) window.loadAnalytics?.() // Google Analytics is downloaded only now (app/GoogleAnalytics.js)
  try {
    localStorage.setItem('cookie-consent', granted ? 'granted' : 'denied')
  } catch (e) {
    // localStorage unavailable (private mode, etc.) — consent still applies for this page load
  }
}

// lang: 'es' | 'en' | 'va', defaults to 'es' until real i18n routing exists (RFC 0001 #7)
export default function ConsentBanner({ lang = 'es' }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let existing = null
    try {
      existing = localStorage.getItem('cookie-consent')
    } catch (e) {
      // treat as undecided
    }
    if (existing === 'granted' || existing === 'denied') {
      updateConsent(existing === 'granted')
    } else {
      setVisible(true)
    }
  }, [])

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
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          onClick={() => {
            updateConsent(false)
            setVisible(false)
          }}
          style={{
            padding: '0.5rem 1rem',
            minHeight: 44,
            background: 'transparent',
            color: 'var(--on-primary)',
            border: '1px solid var(--on-primary-container)',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          {t.reject}
        </button>
        <button
          onClick={() => {
            updateConsent(true)
            setVisible(false)
          }}
          style={{
            padding: '0.5rem 1rem',
            minHeight: 44,
            background: 'var(--cta-bg)',
            color: 'var(--cta-text)',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          {t.accept}
        </button>
      </div>
    </div>
  )
}
