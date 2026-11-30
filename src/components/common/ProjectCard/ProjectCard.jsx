import { FaMapMarkerAlt, FaBuilding } from 'react-icons/fa'
import Button from '../Button/Button'
import './ProjectCard.css'

// status: 'running' | 'upcoming'. `image` (optional) replaces the CSS visual with a real photo.
export default function ProjectCard({ location, count, text, image, status, statusLabel, buttonLabel, to }) {
  return (
    <article className="project-card">
      <div className={`project-card__visual pattern-dark ${image ? 'has-image' : ''}`}>
        {image ? <img src={image} alt={`${location} project`} /> : <FaBuilding aria-hidden="true" className="project-card__bg-icon" />}
        <span className={`badge badge--${status}`}>{statusLabel}</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__top">
          <h3><FaMapMarkerAlt aria-hidden="true" /> {location}</h3>
          <span className="project-card__count">{count} {count === 1 ? 'Project' : 'Projects'}</span>
        </div>
        <p>{text}</p>
        <Button variant="outline-dark" to={to}>{buttonLabel}</Button>
      </div>
    </article>
  )
}
