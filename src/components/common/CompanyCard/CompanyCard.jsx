import './CompanyCard.css'

export default function CompanyCard({ name, type, location, people = [] }) {
  const meta = [type, location].filter(Boolean).join(' · ')
  return (
    <article className="company-card">
      <h3>{name}</h3>
      {meta && <p className="company-card__meta">{meta}</p>}
      {people.length > 0 && <ul>{people.map((person) => <li key={person}>{person}</li>)}</ul>}
    </article>
  )
}
