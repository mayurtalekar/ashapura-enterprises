import { useEffect, useRef, useState } from 'react'

// Counts from 0 to `end` once visible. Non-numeric values are returned untouched.
export default function useCountUp(value, duration = 1600) {
  const ref = useRef(null)
  const end = Number(value)
  const numeric = Number.isFinite(end)
  const [display, setDisplay] = useState(numeric ? 0 : value)

  useEffect(() => {
    if (!numeric) return
    const el = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setDisplay(end); return }
    let raf
    const run = () => {
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min((t - t0) / duration, 1)
        setDisplay(Math.round(end * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect() } }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [end, numeric, duration])

  return [ref, display]
}
