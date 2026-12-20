'use client'

// Clears the saved choice and reloads, so the cookie banner appears again.
export default function CookieSettings({ lang = 'es' }) {
  function reset() {
    try { localStorage.removeItem('cookie-consent') } catch {}
    window.location.reload()
  }
  return <button type="button" className="btn btn-outline" onClick={reset}>{lang === 'en' ? 'Change my cookie choice' : 'Cambiar mi elección de cookies'}</button>
}
