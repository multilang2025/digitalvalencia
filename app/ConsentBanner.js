'use client'

import { useEffect, useState } from 'react'

const COPY = {
  es: {
    text: 'Usamos cookies de análisis para entender cómo se usa el sitio. Puedes aceptarlas o rechazarlas.',
    accept: 'Aceptar',
    reject: 'Rechazar',
    more: 'Más información',
    href: '/politica-de-cookies/',
  },
  en: {
    text: 'We use analytics cookies to understand how the site is used. You can accept or reject them.',
    accept: 'Accept',
    reject: 'Reject',
    more: 'More information',
    href: '/politica-de-cookies/',
  },
  va: {
    text: 'Fem servir cookies d\u2019anàlisi per entendre com s\u2019utilitza el lloc. Pots acceptar-les o rebutjar-les.',
    accept: 'Acceptar',
    reject: 'Rebutjar',
    more: 'Més informació',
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
        background: '#111827',
        color: '#f5f7fa',
        borderTop: '1px solid #2a3344',
        fontSize: '0.9rem',
      }}
    >
      <p style={{ margin: 0, flex: '1 1 300px' }}>
        {t.text}{' '}
        <a href={t.href} style={{ color: '#f5f7fa', textDecoration: 'underline' }}>{t.more}</a>
      </p>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          onClick={() => {
            updateConsent(false)
            setVisible(false)
          }}
          style={{
            padding: '0.5rem 1rem',
            background: 'transparent',
            color: '#f5f7fa',
            border: '1px solid #4b5563',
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
            background: '#2563eb',
            color: '#fff',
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
