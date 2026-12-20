// Animated SVG for the hero: a ranking chart that builds itself (bars grow, line draws, dots pulse). Pure CSS animation,
// switched off with prefers-reduced-motion. Numbers are illustrative shapes only, no data is claimed.
export default function HeroArt({ label }) {
  return (
    <figure className="hero-art" role="img" aria-label={label}>
      <svg viewBox="0 0 480 320" width="100%" height="100%" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="ha-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FF6B1A" />
            <stop offset="1" stopColor="#FF9E1B" />
          </linearGradient>
          <linearGradient id="ha-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8F6BFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#8F6BFF" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <g className="ha-grid" stroke="currentColor" strokeOpacity="0.12">
          {[60, 120, 180, 240].map((y) => <line key={y} x1="24" x2="456" y1={y} y2={y} />)}
        </g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const h = [60, 85, 70, 120, 105, 150, 185][i]
          return <rect key={i} className="ha-bar" style={{ animationDelay: `${i * 90}ms` }} x={42 + i * 60} y={280 - h} width="34" height={h} rx="8" fill="url(#ha-bar)" />
        })}
        <path className="ha-line" d="M59 215 C 110 190, 150 205, 200 165 S 290 150, 330 110 S 410 60, 440 40" fill="none" stroke="url(#ha-line)" strokeWidth="4" strokeLinecap="round" pathLength="1" />
        <circle className="ha-dot" cx="440" cy="40" r="7" fill="#FF9E1B" />
        <circle className="ha-ring" cx="440" cy="40" r="7" fill="none" stroke="#FF9E1B" strokeWidth="2" />
        <g className="ha-chip" transform="translate(40 24)">
          <rect width="150" height="36" rx="18" fill="currentColor" fillOpacity="0.09" />
          <circle cx="20" cy="18" r="6" fill="#2CD3C1" />
          <rect x="34" y="12" width="90" height="5" rx="2.5" fill="currentColor" fillOpacity="0.5" />
          <rect x="34" y="21" width="60" height="4" rx="2" fill="currentColor" fillOpacity="0.28" />
        </g>
      </svg>
    </figure>
  )
}
