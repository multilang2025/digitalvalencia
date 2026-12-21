import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Shared 1200×630 social card (DESIGN.md → Social & Open Graph). Rendered by app/og/[...path]/route.js.
export { ogSize } from './og-size'

function Emblem({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path fill="#FF6B1A" d="M90.2 23.1 L89.4 23.2 L73.5 50.2 L45.3 97.3 L45.2 97.8 L45.4 98.2 L49.3 99.0 L51.5 99.0 L54.7 98.4 L57.4 97.3 L88.0 79.5 L91.0 77.0 L92.8 74.5 L94.0 71.7 L94.7 67.7 L94.7 33.1 L93.8 28.6 L92.1 25.4Z" />
      <path fill="#FF6B1A" d="M19.1 16.8 L19.1 17.1 L19.4 17.4 L25.0 18.0 L35.7 20.9 L40.0 22.6 L46.1 25.9 L61.3 34.9 L65.4 37.6 L67.3 40.2 L68.0 43.1 L68.0 44.9 L68.3 45.2 L68.9 44.8 L84.1 19.2 L83.9 18.5 L80.8 16.4 L56.5 2.4 L53.9 1.5 L50.8 1.0 L46.3 1.5 L43.7 2.4 L29.1 10.7Z" />
      <path fill="#FF9E1B" d="M5.3 47.5 L5.4 47.8 L6.2 47.7 L11.8 43.2 L15.2 41.2 L20.4 38.8 L27.6 36.8 L31.3 36.2 L37.3 35.7 L43.8 33.3 L44.7 32.7 L44.7 32.2 L41.9 30.5 L35.9 27.7 L31.7 26.1 L26.2 24.6 L17.9 23.2 L12.5 23.2 L9.7 23.6 L8.9 24.2 L7.4 26.1 L6.2 28.6 L5.4 31.5Z" />
      <path fill="#EDE4FF" d="M30.9 42.3 L26.4 43.2 L23.4 44.2 L17.9 46.7 L12.1 50.4 L6.7 55.3 L5.3 57.2 L5.4 69.3 L7.0 74.1 L8.9 77.0 L10.6 78.7 L13.2 80.5 L27.2 88.6 L38.8 95.1 L39.6 94.2 L54.1 70.1 L54.2 69.3 L53.5 69.3 L50.9 70.3 L49.0 70.3 L47.7 69.9 L35.2 62.6 L32.8 60.6 L32.0 58.4 L32.1 42.6 L31.7 42.3Z" />
    </svg>
  )
}

// Site fonts as static TTF (the card renderer reads neither woff2 nor variable fonts). Latin subset, SIL Open Font License.
const font = (name, file, weight) => ({ name, weight, style: 'normal', data: readFileSync(join(process.cwd(), 'app/og/fonts', file)) })
export const ogFonts = () => [
  font('Bricolage Grotesque', 'BricolageGrotesque-800.ttf', 800),
  font('Onest', 'Onest-500.ttf', 500),
  font('Onest', 'Onest-700.ttf', 700),
]
const DISPLAY = { fontFamily: 'Bricolage Grotesque', fontWeight: 800 }

const FOOT = {
  es: 'Agencia SEO y marketing digital en Valencia · digitalvalencia.com',
  en: 'SEO agency and digital marketing in Valencia · digitalvalencia.com',
}

// Read when a card is rendered (at build time): a 760x630 crop of the home hero photo.
const photo = () => `data:image/jpeg;base64,${readFileSync(join(process.cwd(), 'public/images/og-valencia.jpg')).toString('base64')}`

const GRID = 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)'
const full = { position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex' }

// One card per page: the page's own title (font size follows its length), a short kicker and the site line in the page's language.
// Dark aubergine like the site: photo on the right, fine grid, orange edge.
export function OgCard({ title = 'Agencia SEO en Valencia', kicker = 'Auditoría gratuita · SEO desde 300 € al mes', lang = 'es' } = {}) {
  const size = title.length <= 28 ? 92 : title.length <= 48 ? 76 : 64
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#160E26', fontFamily: 'Onest', fontWeight: 500 }}>
      <img src={photo()} width={760} height={630} style={{ position: 'absolute', top: 0, right: 0, objectFit: 'cover' }} />
      <div style={{ ...full, background: 'linear-gradient(90deg, #160E26 0%, #160E26 37%, rgba(22,14,38,0.82) 62%, rgba(22,14,38,0.3) 100%)' }} />
      <div style={{ ...full, backgroundImage: GRID, backgroundSize: '48px 48px' }} />
      <div style={{ ...full, flexDirection: 'column', justifyContent: 'space-between', padding: '56px 72px' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Emblem />
          <div style={{ display: 'flex', ...DISPLAY, fontSize: 44, color: '#F4EEFF', marginLeft: 24, letterSpacing: -1 }}>
            Digital<span style={{ color: '#FF7A29', marginLeft: 12 }}>Valencia</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: '#FF9E1B', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 20 }}>{kicker}</div>
          <div style={{ display: 'flex', ...DISPLAY, fontSize: size, color: '#FFFFFF', lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 900, textWrap: 'balance', textShadow: '0 2px 18px rgba(22,14,38,0.9)' }}>{title}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#D8CCF2', textShadow: '0 1px 10px #160E26' }}>{FOOT[lang]}</div>
      </div>
      <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1200, height: 12, display: 'flex', background: 'linear-gradient(90deg, #FF6B1A, #FF9E1B)' }} />
    </div>
  )
}
