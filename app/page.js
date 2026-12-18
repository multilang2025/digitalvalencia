export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem', textAlign: 'center' }}>
      <div>
        <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', margin: 0 }}>Digital Valencia</h1>
        <p style={{ opacity: 0.8, fontSize: '1.125rem' }}>Estamos construyendo algo nuevo. Muy pronto.</p>
        <p style={{ opacity: 0.6 }} lang="en">Something new is on its way. Coming soon.</p>
      </div>
    </main>
  )
}
