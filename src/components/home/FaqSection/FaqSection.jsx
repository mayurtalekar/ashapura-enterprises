import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import Reveal from '../../common/Reveal'
import SectionHeading from '../../common/SectionHeading/SectionHeading'
import { faqs } from '../../../data/pageContent'
import './FaqSection.css'

export default function FaqSection() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section--light">
      <div className="container faq">
        <Reveal><SectionHeading label={faqs.label} heading={faqs.heading} /></Reveal>
        <Reveal className="faq__list">
          {faqs.items.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {item.q}<FaPlus aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${i}`} className="faq__panel" role="region"><p>{item.a}</p></div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
