import PageBanner from '../../components/common/PageBanner/PageBanner'
import SectionHeading from '../../components/common/SectionHeading/SectionHeading'
import CTASection from '../../components/common/CTASection/CTASection'
import Button from '../../components/common/Button/Button'
import Reveal from '../../components/common/Reveal'
import Icon from '../../components/common/iconMap'
import usePageTitle from '../../hooks/usePageTitle'
import { services } from '../../data/pageContent'
import { detailedServices, sellingPlan } from '../../data/services'
import './Services.css'

export default function Services() {
  usePageTitle('Our Services')
  return (
    <>
      <PageBanner {...services.banner} breadcrumbs={[{ label: 'Services' }]} />

      <section className="section">
        <div className="container">
          {detailedServices.map((s, i) => (
            <Reveal key={s.id} id={s.id} variant={i % 2 ? 'right' : 'left'} className={`svc-row ${i % 2 ? 'svc-row--reverse' : ''}`}>
              <div className="svc-row__visual pattern-dark" aria-hidden="true">
                <Icon name={s.icon} />
              </div>
              <div className="svc-row__text">
                <span className="svc-row__num">{String(i + 1).padStart(2, '0')}</span>
                <h2>{s.title}</h2>
                <span className="svc-row__bar" aria-hidden="true" />
                {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--light" id={sellingPlan.id}>
        <div className="container">
          <Reveal><SectionHeading label={sellingPlan.label} heading={sellingPlan.heading} subheading={sellingPlan.subheading} /></Reveal>
          <Reveal className="plan-intro">
            {sellingPlan.intro.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <h3 className="plan-steps-title">{sellingPlan.stepsHeading}</h3>
          <ol className="timeline">
            {sellingPlan.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} variant="zoom" className="timeline__step">
                <span className="timeline__num">{i + 1}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="plan-cta">
            <h3>{sellingPlan.cta.heading}</h3>
            <p>{sellingPlan.cta.text}</p>
            <Button to={sellingPlan.cta.to}>{sellingPlan.cta.buttonLabel}</Button>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  )
}
