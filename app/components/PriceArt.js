import Image from 'next/image'
import { SERVICE_IMAGES } from '../data/service-images'

// Illustrations for the pricing cards. All decorative (the card text says the same), so they are hidden from screen readers.

// Service image on top of a price card: same file as the service page, `service` is the Spanish slug.
export function CardImage({ service, sizes = '(max-width: 767px) 100vw, 400px' }) {
  return <Image src={SERVICE_IMAGES[service].src} alt="" width={1344} height={756} sizes={sizes} className="card-image" />
}

// SEO level: three rising blocks, as many lit as the level (1 to 3).
const BLOCKS = [[95, 74, 36], [165, 50, 60], [235, 26, 84]]

export function LevelArt({ level }) {
  return (
    <svg className="pillar-art" viewBox="0 0 400 120" aria-hidden="true" focusable="false">
      <path className="pa-road" d="M40 110H360" />
      {BLOCKS.map(([x, y, h], i) => (
        <rect key={x} className={i < level ? 'pa-block pa-block-on' : 'pa-block'} x={x} y={y} width="56" height={h} rx="6" />
      ))}
      <circle className="pa-dot" cx={BLOCKS[level - 1][0] + 28} cy={BLOCKS[level - 1][1] - 13} r="6" />
    </svg>
  )
}
