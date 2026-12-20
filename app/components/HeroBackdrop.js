'use client'

import { useEffect, useState } from 'react'
import { HERO_VIDEO_URL } from '../data/hero-video'

// Hero background: fine grid + orange glow (CSS, always) and the Higgsfield clip in dark mode only.
// The video loads only in dark mode, without reduced motion and without data saver; otherwise the grid stays.
export default function HeroBackdrop() {
  const [video, setVideo] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const check = () => {
      const dark = root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
      const saver = navigator.connection && navigator.connection.saveData
      setVideo(Boolean(dark && !calm && !saver))
    }
    check()
    const mo = new MutationObserver(check)
    mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', check)
    return () => { mo.disconnect(); mq.removeEventListener('change', check) }
  }, [])

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <span className="hero-grid-lines" />
      <span className="hero-glow" />
      {video && (
        <video className="hero-video" src={HERO_VIDEO_URL} autoPlay muted loop playsInline preload="metadata" tabIndex={-1} />
      )}
    </div>
  )
}
