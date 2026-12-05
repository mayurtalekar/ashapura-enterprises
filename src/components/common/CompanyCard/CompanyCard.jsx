import './CompanyCard.css'

export default function CompanyCard({ name, activity, registration, image }) {
  return (
    <article className="company-card">
      {image && <img src={image} alt={name} />}
      <h3>{name}</h3>
      <p>{activity}</p>
      {registration && <p>{registration}</p>}
    </article>
  )
}
