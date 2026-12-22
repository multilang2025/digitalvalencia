// Cookie choice, kept in the browser. AEPD guidance: ask again after 24 months at most, and make withdrawing as easy as accepting.
export const OPEN_EVENT = 'open-cookie-settings'
const KEY = 'cookie-consent'
const AT = 'cookie-consent-at'
const MAX_AGE = 1000 * 60 * 60 * 24 * 730

export function readChoice() {
  try {
    const value = localStorage.getItem(KEY)
    if (value !== 'granted' && value !== 'denied') return null
    const at = Number(localStorage.getItem(AT))
    if (!at) localStorage.setItem(AT, String(Date.now())) // choices saved before the date was recorded
    else if (Date.now() - at > MAX_AGE) return null
    return value
  } catch {
    return null
  }
}

export function saveChoice(value) {
  try {
    localStorage.setItem(KEY, value)
    localStorage.setItem(AT, String(Date.now()))
  } catch {
    // storage unavailable (private mode): the choice still applies to this page view
  }
}

// Remove Google Analytics cookies when the visitor refuses or withdraws.
export function dropAnalyticsCookies() {
  const names = document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n === '_ga' || n.startsWith('_ga_'))
  const host = location.hostname.replace(/^www\./, '')
  for (const name of names) {
    for (const domain of ['', `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    }
  }
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT))
