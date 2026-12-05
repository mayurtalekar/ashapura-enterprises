import SmartLink from '../../common/SmartLink'
import { FaArrowRight } from 'react-icons/fa'
import Button from '../../common/Button/Button'
import Tilt from '../../common/Tilt'
import useCountUp from '../../../hooks/useCountUp'
import Reveal from '../../common/Reveal'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { projectsPreview } from '../../../data/projects'
import './ProjectsPreview.css'

function Count({ value }) {
  const [ref, shown] = useCountUp(value, 1200)
  return <strong ref={ref} className="proj-cat__count">{shown}</strong>
}

export default function ProjectsPreview() {
  const { label, heading, description, categories, buttonLabel, buttonTo } = projectsPreview
  return (
    <section className="section section--dark">
      <div className="container">
        <Reveal><SectionHeading light label={label} heading={heading} subheading={description} /></Reveal>
        <div className="grid grid-3">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 100}>
              <Tilt><SmartLink to={c.to} className="proj-cat">
                {c.image && <img src={c.image} alt="" className="proj-cat__image" loading="lazy" />}
                <Count value={c.count} />
                <h3>{c.title}</h3>
                <span className="proj-cat__link">View Projects <FaArrowRight aria-hidden="true" /></span>
              </SmartLink></Tilt>
            </Reveal>
          ))}
        </div>
        <div className="proj-preview__cta"><Button to={buttonTo}>{buttonLabel}</Button></div>
      </div>
    </section>
  )
}
