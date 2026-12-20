'use client'
import ConsentBanner from '../ConsentBanner'
import useLang from './useLang'

export default function ConsentByLang() {
  return <ConsentBanner lang={useLang()} />
}
