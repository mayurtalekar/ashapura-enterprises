import './PersonCard.css'

// Shows the photo when given, otherwise the person's initials.
export default function PersonCard({ name, post, image }) {
  const initials = name.replace(/^(Late\s+)?(Mr|Mrs|Ms|Dr)\.\s*/, '').split(' ').map((w) => w[0]).join('').slice(0, 2)
  return (
    <article className="person-card">
      <div className="person-card__photo">{image ? <img src={image} alt={name} /> : <span aria-hidden="true">{initials}</span>}</div>
      <h3>{name}</h3>
      <p>{post}</p>
    </article>
  )
}
