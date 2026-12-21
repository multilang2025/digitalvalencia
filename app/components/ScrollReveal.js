'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Site-wide, progressive: content below the fold fades and rises in once as it scrolls into view.
// Nothing is hidden without JavaScript, nothing already on screen moves, and prefers-reduced-motion turns it off.
// Uses the browser's own animation API: this runs on every page, so it carries no animation library.
const EASE = 'cubic-bezier(0.2, 0, 0, 1)'
const DURATION = 500
const RISE = 20
const STEP = 70 // delay between neighbours that arrive together, e.g. a row of cards
const MAX_STEPS = 5

const TARGETS = [
  '.section h2', '.section .answer', '.section > .container > .card', '.section .table-wrap',
  '.grid > *', '.pillars > *', '.steps > *', '.proof > *', '.timeline > li',
  '.pain-block', '.resource', '.resources-photo', '.home-contact-grid > *',
].map((s) => `main ${s}`).join(', ')

export default function ScrollReveal() {
  const pathname = usePathname() // the layout stays mounted between pages, so set up again on each one

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // A target inside another target moves with its parent; animating both would fade it twice.
    const targets = [...document.querySelectorAll(TARGETS)].filter((el) => !el.parentElement.closest(TARGETS))
    const hidden = new Set()

    const io = new IntersectionObserver((entries) => {
      let order = 0
      for (const { target: el, isIntersecting, boundingClientRect: box } of entries) {
        if (!hidden.has(el)) {
          // First report: hide only what is still below the screen. An empty box is a section the browser has not laid out yet.
          if (!isIntersecting && (box.top >= window.innerHeight || box.height === 0)) {
            hidden.add(el)
            el.style.opacity = '0'
          } else io.unobserve(el)
        } else if (isIntersecting) {
          io.unobserve(el)
          hidden.delete(el)
          el.style.opacity = ''
          el.animate(
            [{ opacity: 0, transform: `translateY(${RISE}px)` }, { opacity: 1, transform: 'none' }],
            { duration: DURATION, easing: EASE, delay: Math.min(order++, MAX_STEPS) * STEP, fill: 'backwards' },
          )
        }
      }
    }, { rootMargin: '0px 0px -8% 0px' })
    targets.forEach((el) => io.observe(el))

    const showAll = () => {
      io.disconnect()
      hidden.forEach((el) => { el.style.opacity = '' })
      hidden.clear()
    }
    window.addEventListener('beforeprint', showAll)
    return () => {
      window.removeEventListener('beforeprint', showAll)
      showAll()
    }
  }, [pathname])
  return null
}
