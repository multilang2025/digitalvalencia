'use client'

import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import useLang from './useLang'

// Light / dark switch. Default follows the system; a manual choice is stored in localStorage (wrapped: it can throw).
export default function ThemeToggle() {
  const [theme, setTheme] = useState(null)
  const lang = useLang()

  useEffect(() => {
    const set = document.documentElement.dataset.theme
    setTheme(set || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  }, [])

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('dv-theme', next) } catch (e) {}
    setTheme(next)
  }

  const dark = theme === 'dark'
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={lang === 'en' ? (dark ? 'Switch to light mode' : 'Switch to dark mode') : (dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro')}
      title={lang === 'en' ? (dark ? 'Light mode' : 'Dark mode') : (dark ? 'Modo claro' : 'Modo oscuro')}
    >
      {theme && (dark ? <Sun size={18} strokeWidth={1.9} aria-hidden="true" /> : <Moon size={18} strokeWidth={1.9} aria-hidden="true" />)}
    </button>
  )
}
