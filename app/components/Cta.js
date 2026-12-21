import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

// Link styled as a button, with an optional leading icon and an arrow that slides on hover.
// Effects (lift, glow, shimmer, press) live in globals.css on .btn.
export default function Cta({ href, variant = 'accent', icon: Lead, arrow = true, children, className = '', ...rest }) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`.trim()} {...rest}>
      {Lead && <Lead size={18} strokeWidth={2} aria-hidden="true" className="btn-ico" />}
      <span>{children}</span>
      {arrow && (
        <span className="btn-arrow" aria-hidden="true">
          <ArrowRight size={18} strokeWidth={2} />
          <ArrowRight size={18} strokeWidth={2} />
        </span>
      )}
    </Link>
  )
}
