import { useEffect, useState } from 'react'
import './Preloader.css'

const KEY = 'ashapura-preloaded'

// One-time splash per session: buildings rise, then the screen lifts away.
export default function Preloader() {
  const [phase, setPhase] = useState(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return reduce || sessionStorage.getItem(KEY) ? 'done' : 'show'
  })

  useEffect(() => {
    if (phase === 'done') return
    document.body.classList.add('no-scroll')
    const t1 = setTimeout(() => setPhase('leave'), 2000)
    const t2 = setTimeout(() => {
      setPhase('done')
      sessionStorage.setItem(KEY, '1')
      document.body.classList.remove('no-scroll')
    }, 2800)
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.classList.remove('no-scroll') }
  }, [phase === 'done']) // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === 'done') return null
  const heights = [70, 120, 95, 150, 85, 125, 60]
  return (
    <div className={`preloader ${phase === 'leave' ? 'is-leaving' : ''}`} role="status" aria-label="Loading Ashapura Enterprises">
      <div className="preloader__inner">
        <svg viewBox="0 0 260 170" aria-hidden="true">
          {heights.map((h, i) => (
            <rect key={i} x={10 + i * 35} y={160 - h} width="26" height={h} rx="2" style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
          <line x1="0" y1="162" x2="260" y2="162" />
        </svg>
        <div className="preloader__title">Ashapura <span>Enterprises</span></div>
        <p>Building Trust. Creating Opportunities.</p>
        <div className="preloader__bar"><i /></div>
      </div>
    </div>
  )
}
