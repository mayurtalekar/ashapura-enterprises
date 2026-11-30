import { useRef } from 'react'

// 3D tilt + glare that follows the cursor. Disabled on touch devices and for reduced motion.
export default function Tilt({ children, max = 4, className = '' }) {
  const ref = useRef(null)
  const enabled = () => window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches

  const move = (e) => {
    if (!enabled()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-4px)`
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }
  const leave = () => { if (ref.current) ref.current.style.transform = '' }

  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </div>
  )
}
