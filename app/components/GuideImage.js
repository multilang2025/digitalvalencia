import Image from 'next/image'
import { GUIDE_IMAGES } from '../data/guide-images'

// Featured image under the H1 of a guide (1600x900, stored in Supabase: app/data/images.js).
export default function GuideImage({ guide, lang = 'es' }) {
  const img = GUIDE_IMAGES[guide]
  if (!img) return null
  return <Image src={img.src} alt={img[lang]} width={1600} height={900} preload fetchPriority="high" sizes="(max-width: 880px) 100vw, 880px" className="guide-image" />
}
