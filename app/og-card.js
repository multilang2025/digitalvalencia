// Shared 1200×630 social card (DESIGN.md → Social & Open Graph). Used by opengraph-image.js and twitter-image.js.
export const ogAlt = 'Digital Valencia: lo digital en Valencia, explicado y comparado'
export const ogSize = { width: 1200, height: 630 }

function Emblem({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path d="M47 6 L88 29 L88 71 L52 92 L60 74 L72 66 L72 40 L58 31 Z" fill="#FF6B1A" stroke="#FF6B1A" strokeWidth="4" strokeLinejoin="round" />
      <path d="M12 46 L34 54 L50 72 L48 92 L12 72 Z" fill="#0E1E38" stroke="#0E1E38" strokeWidth="4" strokeLinejoin="round" />
      <path d="M13 30 L40 14 L48 26 L32 44 L13 38 Z" fill="#FF6B1A" stroke="#FF6B1A" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  )
}

export function OgCard() {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#FFF9E6', padding: '64px 80px', borderLeft: '24px solid #FF6B1A' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Emblem />
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 700, color: '#0E1E38', marginLeft: 24, letterSpacing: -1 }}>Digital Valencia</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, color: '#0E1E38', lineHeight: 1.08, maxWidth: 1000 }}>
          Precios, agencias, ayudas y eventos digitales en Valencia
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 26, color: '#3B4856' }}>Lo digital en Valencia, explicado y comparado · digitalvalencia.com</div>
    </div>
  )
}
