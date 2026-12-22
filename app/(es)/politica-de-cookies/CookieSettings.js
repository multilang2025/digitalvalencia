'use client'
import { openCookieSettings } from '../../lib-consent'

// Opens the cookie banner again so the choice can be changed.
export default function CookieSettings({ lang = 'es' }) {
  return <button type="button" className="btn btn-outline" onClick={openCookieSettings}>{lang === 'en' ? 'Change my cookie choice' : 'Cambiar mi elección de cookies'}</button>
}
