'use client'

import Link from 'next/link'
import { SERVICE_ICONS } from './ServiceIcon'
import { NAV_SERVICES } from '../data/nav-services'

// Service links of the phone menu, in their own file so the icons load only when the submenu opens.
export default function DrawerServices({ lang }) {
  return NAV_SERVICES[lang].map(([href, label, slug]) => {
    const Glyph = SERVICE_ICONS[slug]
    return <Link key={href} href={href}>{Glyph && <Glyph size={22} weight="duotone" aria-hidden="true" />}<span>{label}</span></Link>
  })
}
