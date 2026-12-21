import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ServiceIcon from './ServiceIcon'
import { groupServices } from '../data/service-groups'

const UI = {
  es: { base: '/servicios/', more: 'Ver el servicio' },
  en: { base: '/en/services/', more: 'See the service' },
}

// Service cards split by type (owner's hard rule, DESIGN.md: "Card rows"). `level` is the heading level of the type name.
export default function ServiceGroups({ services, lang, level = 2 }) {
  const u = UI[lang]
  const Group = `h${level}`
  const Card = `h${level + 1}`
  return groupServices(services, lang).map((g) => (
    <div key={g.key} className="service-group">
      <Group className="service-group-title">{g.title}</Group>
      <div className="grid grid-3">
        {g.services.map((s) => (
          <Link key={s.slug} href={`${u.base}${s.slug}/`} className="card card-link">
            <div className="card-head">
              <ServiceIcon slug={s.es || s.slug} />
              <Card>{s.short}</Card>
            </div>
            <p className="muted">{s.card}</p>
            <span className="more">{u.more} <ArrowRight size={16} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </div>
  ))
}
