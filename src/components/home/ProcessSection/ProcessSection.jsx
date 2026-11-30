import Reveal from '../../common/Reveal'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { process } from '../../../data/pageContent'
import './ProcessSection.css'

export default function ProcessSection() {
  const { label, heading, subheading, steps } = process
  return (
    <section className="section">
      <div className="container">
        <Reveal><SectionHeading label={label} heading={heading} subheading={subheading} /></Reveal>
        <ol className="process">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 120} variant="zoom" className="process__step">
              <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
