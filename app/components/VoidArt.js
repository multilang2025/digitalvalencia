// Decorative animated SVG for the empty areas of a page: beside a heading, in the side margins of a narrow
// reading column, or under a short column. Shapes only: no text, no figures, nothing a reader has to understand.
// Hidden from assistive tech, shown on wide screens only (CSS), and still under prefers-reduced-motion.
const CELLS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

function Motif({ kind }) {
  if (kind === 'orbit') return (
    <>
      <ellipse className="va-soft" cx="120" cy="120" rx="96" ry="40" transform="rotate(-18 120 120)" />
      <ellipse className="va-faint" cx="120" cy="120" rx="64" ry="92" transform="rotate(24 120 120)" />
      <circle className="va-fill" cx="120" cy="120" r="22" />
      <circle className="va-ring va-pulse" cx="120" cy="120" r="22" />
      <g className="va-spin"><circle className="va-dot" cx="216" cy="120" r="6" /></g>
      <g className="va-spin va-slow va-back"><circle className="va-node" cx="120" cy="34" r="8" /></g>
      {[[38, 46], [206, 52], [44, 196], [196, 204]].map(([x, y], i) => <circle key={x + y} className="va-star" style={{ animationDelay: `${i * 0.7}s` }} cx={x} cy={y} r="2.5" />)}
    </>
  )
  if (kind === 'grants') return (
    <>
      <rect className="va-card" x="30" y="40" width="96" height="124" rx="10" />
      {[66, 86, 106, 126].map((y, i) => <path key={y} className="va-faint" d={`M46 ${y}H${i % 2 ? 96 : 110}`} />)}
      <path className="va-line va-flow" d="M126 100C160 100 150 150 184 150" />
      <circle className="va-fill" cx="190" cy="166" r="26" />
      <circle className="va-ring va-pulse" cx="190" cy="166" r="26" />
      <path className="va-check" d="M178 166l9 9 16-18" />
      <circle className="va-node" cx="52" cy="186" r="9" /><circle className="va-node" cx="80" cy="198" r="9" /><circle className="va-node va-float" cx="108" cy="186" r="9" />
    </>
  )
  if (kind === 'calendar') return (
    <>
      <rect className="va-card" x="34" y="44" width="172" height="156" rx="12" />
      <path className="va-soft" d="M34 78H206M78 34V54M162 34V54" />
      {CELLS.map((i) => (
        <rect key={i} className={i === 6 ? 'va-cell va-cell-on' : 'va-cell va-blink'} style={{ animationDelay: `${(i * 0.45) % 4}s` }}
          x={50 + (i % 4) * 37} y={92 + Math.floor(i / 4) * 34} width="26" height="24" rx="5" />
      ))}
      <circle className="va-ring va-pulse" cx="137" cy="138" r="14" />
    </>
  )
  if (kind === 'map') return (
    <>
      <path className="va-faint" d="M10 70H230M10 140H230M10 200H230M60 20L84 220M150 20L132 220M200 20L214 220" />
      <path className="va-line va-flow" d="M24 204L96 190L112 132L168 118" />
      <ellipse className="va-ring va-pulse" cx="168" cy="122" rx="20" ry="7" />
      <path className="va-pin" d="M168 122c-13-17-20-26-20-36a20 20 0 0 1 40 0c0 10-7 19-20 36Z" />
      <circle className="va-hole" cx="168" cy="86" r="7" />
      <circle className="va-node" cx="96" cy="190" r="7" /><circle className="va-node" cx="24" cy="204" r="7" />
    </>
  )
  if (kind === 'people') return (
    <>
      <circle className="va-fill" cx="64" cy="150" r="24" /><circle className="va-fill" cx="176" cy="150" r="24" />
      <path className="va-line va-flow" d="M88 150H152" />
      <path className="va-soft" d="M40 206a26 26 0 0 1 48 0M152 206a26 26 0 0 1 48 0" />
      <g className="va-float"><rect className="va-card" x="36" y="40" width="92" height="52" rx="12" /><path className="va-faint" d="M52 58H110M52 72H94" /></g>
      <g className="va-float va-late"><rect className="va-card va-card-on" x="116" y="74" width="88" height="40" rx="12" /><path className="va-soft" d="M130 94H188" /></g>
    </>
  )
  // 'signal': the default, a line that climbs across a faint grid
  return (
    <>
      <path className="va-faint" d="M20 60H220M20 110H220M20 160H220M20 210H220" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} className="va-bar" style={{ animationDelay: `${i * 0.5}s` }} x={34 + i * 38} y={210 - [40, 62, 54, 96, 130][i]} width="22" height={[40, 62, 54, 96, 130][i]} rx="6" />)}
      <path className="va-line va-flow" d="M30 178C70 160 90 172 122 138S170 120 196 70" />
      <circle className="va-dot" cx="196" cy="70" r="6" /><circle className="va-ring va-pulse" cx="196" cy="70" r="6" />
    </>
  )
}

const Tile = ({ kind, className = '' }) => (
  <svg className={`void-art ${className}`} viewBox="0 0 240 240" aria-hidden="true" focusable="false"><Motif kind={kind} /></svg>
)

// Beside a page heading: <div className="head-row"><h1>...</h1><HeadArt kind="grants" /></div>
export function HeadArt({ kind }) {
  return (
    <svg className="void-art head-art" viewBox="0 0 400 240" aria-hidden="true" focusable="false">
      <path className="va-soft va-flow va-slow" d="M0 200C60 200 70 120 120 120S150 70 170 110" />
      <circle className="va-node" cx="120" cy="120" r="7" />
      <g transform="translate(160 0)"><Motif kind={kind} /></g>
    </svg>
  )
}

// In the two side margins of a narrow reading column. First child of the column's .container; `col` is its max width (880, 960 or 1040).
export function SideArt({ kind, col = 880 }) {
  return (
    <>
      <div className={`side-art side-left side-${col}`} aria-hidden="true">
        <svg className="void-art" viewBox="0 0 160 560" focusable="false">
          <path className="va-faint" d="M80 0V560" />
          <path className="va-line va-flow va-slow" d="M80 20C80 90 30 110 30 180S130 260 130 340S80 420 80 540" />
          {[[80, 20], [30, 180], [130, 340], [80, 540]].map(([x, y], i) => (
            <g key={y}><circle className="va-node" cx={x} cy={y} r="8" /><circle className="va-ring va-pulse" style={{ animationDelay: `${i * 1.1}s` }} cx={x} cy={y} r="8" /></g>
          ))}
        </svg>
      </div>
      <div className={`side-art side-right side-${col}`} aria-hidden="true">
        <Tile kind={kind} />
        <svg className="void-art side-tail" viewBox="0 0 160 260" focusable="false">
          <path className="va-faint va-flow va-slow" d="M80 0C80 80 40 100 40 160S110 210 110 260" />
          <circle className="va-node" cx="40" cy="160" r="7" /><circle className="va-star" cx="118" cy="70" r="3" /><circle className="va-star" style={{ animationDelay: '1.4s' }} cx="30" cy="40" r="2.5" />
        </svg>
      </div>
    </>
  )
}

// Under a heading or a short card, in a column that would otherwise stay empty.
export function BlockArt({ kind, className = '' }) {
  return <Tile kind={kind} className={`block-art ${className}`} />
}
