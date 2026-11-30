import Reveal from '../../common/Reveal'
import Icon from '../../common/iconMap'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { whyChooseUs } from '../../../data/whyChooseUs'
import './WhyChooseUs.css'

export default function WhyChooseUs() {
  const { label, heading, description, items } = whyChooseUs
  return (
    <section className="section section--light">
      <div className="container">
        <Reveal><SectionHeading label={label} heading={heading} subheading={description} /></Reveal>
        <div className="grid grid-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100} className="why-item">
              <div className="why-item__icon"><Icon name={item.icon} /></div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
