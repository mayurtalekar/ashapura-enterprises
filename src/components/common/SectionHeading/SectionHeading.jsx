import './SectionHeading.css'

export default function SectionHeading({ label, heading, subheading, align = 'center', light = false }) {
  return (
    <div className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}>
      {label && <span className="section-heading__label">{label}</span>}
      <h2 className="section-heading__title">{heading}</h2>
      <span className="section-heading__bar" aria-hidden="true" />
      {subheading && <p className="section-heading__sub">{subheading}</p>}
    </div>
  )
}
