import { useRef } from 'react'
import { FaChevronDown } from 'react-icons/fa'
import QuickSearch from '../QuickSearch/QuickSearch'
import Skyline from '../../common/Skyline/Skyline'
import Button from '../../common/Button/Button'
import SmartLink from '../../common/SmartLink'
import useCountUp from '../../../hooks/useCountUp'
import { home } from '../../../data/pageContent'
import './HeroSection.css'

function Stat({ value, label }) {
  const [ref, shown] = useCountUp(value)
  // years like 2014 should not be comma-formatted
  return (
    <div className="hero__stat">
      <strong ref={ref}>{shown}</strong>
      <span>{label}</span>
    </div>
  )
}

export default function HeroSection() {
  const { hero } = home
  const ref = useRef(null)

  // cursor parallax (fine pointers only)
  const onMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }

  return (
    <section ref={ref} onMouseMove={onMove} className="hero pattern-dark">
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />
      <div className="hero__sun" aria-hidden="true" />
      <div className="hero__cloud hero__cloud--1" aria-hidden="true" />
      <div className="hero__cloud hero__cloud--2" aria-hidden="true" />
      <Skyline variant="hero" />
      <div className="container hero__content">
        <SmartLink to="/services#self-redevelopment" className="hero__highlight anim">{hero.highlight}</SmartLink>
        <span className="hero__badge anim" style={{ '--d': '0.1s' }}>{hero.badge}</span>
        <h1 aria-label={hero.heading}>
          {hero.heading.split(' ').map((w, i) => (
            <span key={i} className="word" aria-hidden="true"><span style={{ '--i': i }}>{w}&nbsp;</span></span>
          ))}
        </h1>
        <h2 className="hero__sub gradient-text anim" style={{ '--d': '0.45s' }}>{hero.subheading}</h2>
        <p className="anim" style={{ '--d': '0.6s' }}>{hero.description}</p>
        <div className="hero__buttons anim" style={{ '--d': '0.8s' }}>
          <Button to={hero.primaryButton.to}>{hero.primaryButton.label}</Button>
          <Button variant="outline" to={hero.secondaryButton.to}>{hero.secondaryButton.label}</Button>
        </div>
        <QuickSearch />
      </div>
      <span className="hero__scroll" aria-hidden="true"><FaChevronDown /></span>
      <div className="hero__stats anim" style={{ '--d': '1s' }}>
        <div className="container hero__stats-grid">
          {hero.stats.map((s) => <Stat key={s.label} {...s} />)}
        </div>
      </div>
    </section>
  )
}
