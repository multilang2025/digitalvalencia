'use client'
import { imageUrl } from './data/images'

// next/image asks for a width; Supabase already holds that size, so our server does no image work.
export default function imageLoader({ src, width }) {
  return imageUrl(src, width)
}
