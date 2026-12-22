import Image from 'next/image'
import { SERVICE_IMAGES } from '../data/service-images'

// Featured image of a service page (1344x756, stored in Supabase: app/data/images.js).
// Beside the answer on desktop, under the first CTA on phones, so the CTA stays above the fold.
export default function ServiceImage({ service, lang = 'es' }) {
  const img = SERVICE_IMAGES[service]
  if (!img) return null
  return <Image src={img.src} alt={img[lang]} width={1344} height={756} loading="eager" sizes="(max-width: 1023px) 100vw, 520px" className="service-image" />
}
