import { useState } from 'react'
import SmartLink from '../../common/SmartLink'
import { FaMapMarkerAlt } from 'react-icons/fa'
import Reveal from '../../common/Reveal'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { presence, presenceContent } from '../../../data/projects'
import './PresenceMap.css'

// Stylised map: pins are placed from real lat/lon, scaled into a 600x400 canvas.
const LON = [72.93, 73.38]
const LAT = [18.93, 19.27]
const project = (p) => ({
  x: 50 + ((p.lon - LON[0]) / (LON[1] - LON[0])) * 500,
  y: 50 + ((LAT[1] - p.lat) / (LAT[1] - LAT[0])) * 300,
})

export default function PresenceMap() {
  const [active, setActive] = useState(null)
  return (
    <section className="section">
      <div className="container">
        <Reveal><SectionHeading {...presenceContent} /></Reveal>
        <div className="presence">
          <Reveal variant="left" className="presence__list">
            {presence.map((p) => (
              <SmartLink
                key={p.name}
                to={`/contact?interest=buying&location=${p.name}`}
                className={`presence__chip ${active === p.name ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(p.name)} onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.name)} onBlur={() => setActive(null)}
              >
                <FaMapMarkerAlt aria-hidden="true" />
                <strong>{p.name}</strong>
                <span>
                  {p.running > 0 && <em className="tag tag--run">{p.running} Running</em>}
                  {p.upcoming > 0 && <em className="tag tag--up">{p.upcoming} Upcoming</em>}
                </span>
              </SmartLink>
            ))}
          </Reveal>

          <Reveal variant="right" className="presence__map pattern-dark">
            <div className="presence__radar" aria-hidden="true" />
            <svg viewBox="0 0 600 400" role="img" aria-label="Map showing project locations: Dombivli, Vashi, Panvel, Neral and Vangani">
              {presence.map((p, i) => {
                const a = project(p)
                return presence.slice(i + 1).map((q) => {
                  const b = project(q)
                  return <line key={p.name + q.name} className="presence__link" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                })
              })}
              {presence.map((p, i) => {
                const { x, y } = project(p)
                const on = active === p.name
                return (
                  <g key={p.name} className={`presence__pin ${on ? 'is-active' : ''}`} onMouseEnter={() => setActive(p.name)} onMouseLeave={() => setActive(null)}>
                    <circle className="ring" cx={x} cy={y} r="8" style={{ animationDelay: `${i * 0.4}s` }} />
                    <circle className="ring ring--2" cx={x} cy={y} r="8" style={{ animationDelay: `${i * 0.4 + 1}s` }} />
                    <circle className="dot" cx={x} cy={y} r={on ? 10 : 7} />
                    <text x={x} y={y - 18} textAnchor="middle">{p.name}</text>
                  </g>
                )
              })}
            </svg>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
