import { FaBuilding } from 'react-icons/fa'
import Button from '../../common/Button/Button'
import Reveal from '../../common/Reveal'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { home } from '../../../data/pageContent'
import './IntroSection.css'

export default function IntroSection() {
  const { intro } = home
  return (
    <section className="section intro">
      <div className="container intro__grid">
        <Reveal variant="left">
          <SectionHeading align="left" label={intro.label} heading={intro.heading} />
          {intro.paragraphs.map((p) => <p key={p} className="intro__p">{p}</p>)}
          <Button to={intro.button.to}>{intro.button.label}</Button>
        </Reveal>
        <Reveal variant="right" delay={150} className="intro__visual pattern-dark">
          <FaBuilding className="intro__icon" aria-hidden="true" />
          <div className="intro__card">
            <span>{intro.card.small}</span>
            <strong>{intro.card.big}</strong>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
