import Reveal from '../../common/Reveal'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import Tilt from '../../common/Tilt'
import ServiceCard from '../../common/ServiceCard/ServiceCard'
import { servicesPreview, servicesIntro } from '../../../data/services'
import './ServicesPreview.css'

export default function ServicesPreview() {
  return (
    <section className="section section--light">
      <div className="container">
        <Reveal><SectionHeading {...servicesIntro} /></Reveal>
        <div className="grid grid-3">
          {servicesPreview.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 100}><Tilt><ServiceCard icon={s.icon} title={s.title} text={s.text} /></Tilt></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
