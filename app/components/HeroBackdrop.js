'use client'

import { useEffect, useState } from 'react'
import { HERO_VIDEO_URL } from '../data/hero-video'

// Hero background: fine grid + orange glow (CSS, always) and the Higgsfield clip.
// The clip is 1.1 MB of decoration, so it loads only on wide screens, after the page itself has loaded,
// and without reduced motion or data saver; otherwise the grid stays. It fades in once it plays.
export default function HeroBackdrop() {
  const [video, setVideo] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const wide = matchMedia('(min-width: 1024px)').matches
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const saver = navigator.connection && navigator.connection.saveData
    if (!wide || calm || saver) return
    const start = () => setVideo(true)
    if (document.readyState === 'complete') { start(); return }
    window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <span className="hero-grid-lines" />
      <span className="hero-glow" />
      {video && (
        <video className={`hero-video${playing ? ' is-playing' : ''}`} src={HERO_VIDEO_URL} autoPlay muted loop playsInline preload="metadata" tabIndex={-1} onPlaying={() => setPlaying(true)} />
      )}
    </div>
  )
}
