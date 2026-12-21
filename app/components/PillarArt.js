// Decorative graphics for the three home service panels: no text and no figures.
const NODES = [[40, 60], [120, 30], [120, 90], [200, 60], [280, 30], [280, 90], [360, 60]]

export default function PillarArt({ kind }) {
  return (
    <svg className="pillar-art" viewBox="0 0 400 120" aria-hidden="true" focusable="false">
      {kind === 'local' && (
        <>
          <path className="pa-road" d="M0 30H400M0 70H400M0 105H400M60 0L90 120M170 0L150 120M260 0L300 120M340 0L330 120" />
          <path className="pa-line" d="M20 105L150 95L165 55L255 50" />
          <ellipse className="pa-ring" cx="255" cy="58" rx="24" ry="8" />
          <path className="pa-pin" d="M255 58c-10-13-15-20-15-27a15 15 0 0 1 30 0c0 7-5 14-15 27Z" />
          <circle className="pa-hole" cx="255" cy="31" r="5" />
        </>
      )}
      {kind === 'marketing' && (
        <>
          <path className="pa-line pa-soft" d="M0 90C60 90 80 40 140 55S240 100 300 60S370 30 400 35" />
          <path className="pa-line" d="M0 105C70 100 90 70 150 80S240 40 290 50S360 20 400 8" />
          <circle className="pa-dot" cx="150" cy="80" r="5" /><circle className="pa-dot" cx="290" cy="50" r="5" />
        </>
      )}
      {kind === 'transformacion' && (
        <>
          <path className="pa-line pa-soft" d="M40 60L120 30L200 60L280 30L360 60M40 60L120 90L200 60L280 90L360 60" />
          {NODES.map(([x, y]) => <circle key={`${x}-${y}`} className="pa-node" cx={x} cy={y} r="12" />)}
        </>
      )}
    </svg>
  )
}
