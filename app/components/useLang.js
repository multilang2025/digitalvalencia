'use client'
import { usePathname } from 'next/navigation'
import { langOf } from '../data/i18n'

export default function useLang() {
  return langOf(usePathname() || '/')
}
