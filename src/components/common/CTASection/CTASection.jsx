import Button from '../Button/Button'
import Reveal from '../Reveal'
import { home } from '../../../data/pageContent'
import Skyline from '../Skyline/Skyline'
import './CTASection.css'

export default function CTASection({
  heading = home.cta.heading,
  description = home.cta.description,
  buttonLabel = home.cta.buttonLabel,
  to = home.cta.to,
}) {
  return (
    <section className="cta-section">
      <div className="cta-section__shape" aria-hidden="true" />
      <Skyline variant="mini" seed={23} />
      <Reveal className="container cta-section__inner">
        <h2>{heading}</h2>
        <p>{description}</p>
        <Button variant="dark" to={to}>{buttonLabel}</Button>
      </Reveal>
    </section>
  )
}
