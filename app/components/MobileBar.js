'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FileText, Phone, MessageCircle, Mail } from 'lucide-react'
import { OWNER } from '../data/legal'
import { langOf } from '../data/i18n'

const T = {
  es: { contact: 'Contacto', call: 'Llamar', chat: 'Chat', email: 'Email', quote: '/presupuesto/', label: 'Contacto rápido' },
  en: { contact: 'Contact', call: 'Call', chat: 'Chat', email: 'Email', quote: '/en/quote/', label: 'Quick contact' },
}

// Fixed bottom action bar, phones only (same pattern as ValenciaMove).
export default function MobileBar() {
  const lang = langOf(usePathname() || '/')
  const t = T[lang]
  return (
    <nav className="mobile-bar" aria-label={t.label}>
      <Link href={t.quote}><FileText size={20} strokeWidth={1.9} aria-hidden="true" /><span>{t.contact}</span></Link>
      <a href={OWNER.phoneHref}><Phone size={20} strokeWidth={1.9} aria-hidden="true" /><span>{t.call}</span></a>
      <a href={OWNER.whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} strokeWidth={1.9} aria-hidden="true" /><span>{t.chat}</span></a>
      <a href={`mailto:${OWNER.email}`}><Mail size={20} strokeWidth={1.9} aria-hidden="true" /><span>{t.email}</span></a>
    </nav>
  )
}
