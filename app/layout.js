export const metadata = {
  title: 'Digital Valencia',
  description: 'Digital Valencia — próximamente.',
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#0b1220', color: '#f5f7fa' }}>
        {children}
      </body>
    </html>
  )
}
