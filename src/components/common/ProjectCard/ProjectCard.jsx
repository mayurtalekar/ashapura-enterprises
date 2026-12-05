import { FaMapMarkerAlt, FaBuilding } from 'react-icons/fa'
import Button from '../Button/Button'
import SmartLink from '../SmartLink'
import './ProjectCard.css'

// status: 'running' | 'upcoming'. `image` (optional) replaces the CSS visual with a real photo.
// A named project can pass `detailTo` to link to its own page.
export default function ProjectCard({ name, location, count, text, image, status, statusLabel, buttonLabel, to, detailTo, gallery = [] }) {
  // preview of the other photos, so visitors can see there is more on the detail page
  const others = gallery.filter((photo) => photo.src !== image)
  const thumbs = others.slice(0, 3)
  const hidden = others.length - thumbs.length
  return (
    <article className="project-card">
      <div className={`project-card__visual pattern-dark ${image ? 'has-image' : ''}`}>
        {image ? <img src={image} alt={name || `${location} project`} /> : <FaBuilding aria-hidden="true" className="project-card__bg-icon" />}
        <span className={`badge badge--${status}`}>{statusLabel}</span>
      </div>
      {detailTo && thumbs.length > 0 && (
        <SmartLink to={detailTo} className="project-card__thumbs" aria-label={`View all ${gallery.length} photos of ${name}`}>
          {thumbs.map((photo, i) => (
            <span key={photo.src}>
              <img src={photo.src} alt="" loading="lazy" />
              {hidden > 0 && i === thumbs.length - 1 && <em>+{hidden}</em>}
            </span>
          ))}
        </SmartLink>
      )}
      <div className="project-card__body">
        <div className="project-card__top">
          <h3><FaMapMarkerAlt aria-hidden="true" /> {name || location}</h3>
          <span className="project-card__count">{name ? location : `${count} ${count === 1 ? 'Project' : 'Projects'}`}</span>
        </div>
        <p>{text}</p>
        <div className="project-card__actions">
          {detailTo && <Button to={detailTo}>View Details</Button>}
          <Button variant="outline-dark" to={to}>{buttonLabel}</Button>
        </div>
      </div>
    </article>
  )
}
