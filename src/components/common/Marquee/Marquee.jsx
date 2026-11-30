import { marquee } from '../../../data/pageContent'
import './Marquee.css'

export default function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((t, i) => (
          <span key={i} className="marquee__item">{t}<i /></span>
        ))}
      </div>
    </div>
  )
}
