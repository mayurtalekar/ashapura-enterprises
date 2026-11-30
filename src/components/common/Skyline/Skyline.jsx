import { useMemo } from 'react'
import './Skyline.css'

// deterministic random so the skyline is identical on every render
function rng(seed) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const W = 1440

function buildLayer(rand, { minH, maxH, minW, maxW, H }) {
  const out = []
  let x = -20
  while (x < W + 20) {
    const w = Math.round(minW + rand() * (maxW - minW))
    const h = Math.round(minH + rand() * (maxH - minH))
    const cols = Math.max(2, Math.floor((w - 12) / 16))
    const rows = Math.max(2, Math.floor((h - 20) / 22))
    const windows = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rand() < 0.38) {
          windows.push({ x: x + 8 + c * 16, y: H - h + 12 + r * 22, tone: rand() < 0.7 ? 'o' : 'y', d: (rand() * 6).toFixed(2), t: (3 + rand() * 4).toFixed(2) })
        }
      }
    }
    out.push({ x, w, h, delay: (out.length * 0.07).toFixed(2), windows, antenna: rand() < 0.3, roof: rand() < 0.4 })
    x += w + Math.round(rand() * 6)
  }
  return out
}

// variant: 'hero' (tall, crane, stars) | 'mini' (low strip for banners / CTA)
export default function Skyline({ variant = 'hero', seed = 7 }) {
  const hero = variant === 'hero'
  const H = hero ? 700 : 240

  const { back, front, stars } = useMemo(() => {
    const rand = rng(seed)
    const back = buildLayer(rand, hero ? { minH: 200, maxH: 400, minW: 60, maxW: 120, H } : { minH: 60, maxH: 170, minW: 50, maxW: 100, H })
    const front = buildLayer(rand, hero ? { minH: 90, maxH: 260, minW: 50, maxW: 105, H } : { minH: 30, maxH: 110, minW: 40, maxW: 90, H })
    const stars = hero ? Array.from({ length: 46 }, () => ({ x: rand() * W, y: rand() * 260, r: 0.8 + rand() * 1.6, d: (rand() * 5).toFixed(2) })) : []
    return { back, front, stars }
  }, [seed, hero, H])

  const renderLayer = (layer, cls) =>
    layer.map((b, i) => (
      <g key={`${cls}-${i}`} className={`sk-b ${cls}`} style={{ animationDelay: `${b.delay}s` }}>
        <rect x={b.x} y={H - b.h} width={b.w} height={b.h + 2} />
        {b.roof && <rect className="sk-roof" x={b.x + b.w * 0.2} y={H - b.h - 12} width={b.w * 0.6} height={12} />}
        {b.antenna && <line className="sk-antenna" x1={b.x + b.w / 2} x2={b.x + b.w / 2} y1={H - b.h} y2={H - b.h - 34} />}
        {b.windows.map((w, j) => (
          <rect key={j} className={`sk-w sk-w--${w.tone}`} x={w.x} y={w.y} width="8" height="11" rx="1" style={{ animationDelay: `${w.d}s`, animationDuration: `${w.t}s` }} />
        ))}
      </g>
    ))

  return (
    <svg className={`skyline skyline--${variant}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {stars.map((s, i) => <circle key={i} className="sk-star" cx={s.x} cy={s.y} r={s.r} style={{ animationDelay: `${s.d}s` }} />)}
      {renderLayer(back, 'sk-back')}
      {renderLayer(front, 'sk-front')}
      {hero && (
        <g className="sk-crane" transform={`translate(1120 ${H})`}>
          <g className="sk-crane-tower">
            <rect x="-9" y="-330" width="18" height="330" />
            {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M-9 ${-i * 20} L9 ${-i * 20 - 20} M9 ${-i * 20} L-9 ${-i * 20 - 20}`} />)}
          </g>
          <g className="sk-crane-arm" style={{ transformOrigin: '0px -330px' }}>
            <rect x="-210" y="-342" width="330" height="9" />
            <rect x="-230" y="-342" width="24" height="26" className="sk-counter" />
            <path d="M-9 -342 L0 -372 L9 -342 M0 -372 L-200 -342 M0 -372 L110 -342" />
            <g className="sk-hook" style={{ transformOrigin: '90px -333px' }}>
              <line x1="90" y1="-333" x2="90" y2="-250" />
              <path d="M82 -250 h16 l-3 12 h-10z" className="sk-block" />
            </g>
          </g>
        </g>
      )}
    </svg>
  )
}
