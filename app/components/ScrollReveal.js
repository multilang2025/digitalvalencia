'use client'
import { useEffect } from 'react'
import { animate, inView, stagger } from 'motion'

// Site-wide, progressive: content below the fold fades and rises in once as it scrolls into view.
// Nothing is hidden without JavaScript, nothing above the fold moves, and prefers-reduced-motion turns it off.
const EASE = [0.2, 0, 0, 1]

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const below = (el) => el.getBoundingClientRect().top > window.innerHeight
    const stops = []

    document.querySelectorAll('main .section h2, main .section .answer, main .section > .container > .card').forEach((el) => {
      if (!below(el)) return
      el.style.opacity = '0'
      stops.push(inView(el, () => { animate(el, { opacity: [0, 1], y: [16, 0] }, { duration: 0.5, ease: EASE }) }, { amount: 0.2 }))
    })

    document.querySelectorAll('main .grid').forEach((grid) => {
      if (!below(grid)) return
      const items = Array.from(grid.children)
      items.forEach((el) => { el.style.opacity = '0' })
      stops.push(inView(grid, () => {
        animate(items, { opacity: [0, 1], y: [24, 0] }, { duration: 0.55, ease: EASE, delay: stagger(0.07) })
      }, { amount: 0.15 }))
    })

    return () => stops.forEach((stop) => stop && stop())
  }, [])
  return null
}
