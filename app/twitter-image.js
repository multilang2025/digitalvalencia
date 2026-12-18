import { ImageResponse } from 'next/og'

// Default social card for every page (1200×630). Colours from DESIGN.md.
export const alt = 'Digital Valencia: todo lo digital en Valencia, explicado y comparado'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#FDF9F1',
          padding: '72px 80px',
          borderLeft: '24px solid #003752',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, color: '#006A63', letterSpacing: 2 }}>DIGITALVALENCIA.COM</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, color: '#003752', lineHeight: 1.05 }}>Digital Valencia</div>
          <div style={{ display: 'flex', fontSize: 40, color: '#1C1C17', marginTop: 24, maxWidth: 950 }}>
            Precios, agencias, ayudas y eventos para hacer negocio digital en Valencia.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#1C1C17' }}>Un proyecto del grupo BeTranslated</div>
      </div>
    ),
    { ...size }
  )
}
