'use client'

import { useEffect, useState } from 'react'
import { HERO_VIDEO_URL } from '../data/hero-video'

// Hero background: fine grid + orange glow (CSS, always) and the Higgsfield clip.
// The video loads only without reduced motion and without data saver; otherwise the grid stays.
export default function HeroBackdrop() {
  const [video, setVideo] = useState(false)

  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const saver = navigator.connection && navigator.connection.saveData
    setVideo(!calm && !saver)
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
