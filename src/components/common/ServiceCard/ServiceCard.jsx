import Icon from '../iconMap'
import './ServiceCard.css'

export default function ServiceCard({ icon, title, text }) {
  return (
    <article className="service-card">
      <div className="service-card__icon"><Icon name={icon} /></div>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
    </article>
  )
}
