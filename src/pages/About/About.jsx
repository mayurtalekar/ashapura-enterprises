import { FaBullseye, FaEye } from 'react-icons/fa'
import PageBanner from '../../components/common/PageBanner/PageBanner'
import SectionHeading from '../../components/common/SectionHeading/SectionHeading'
import CTASection from '../../components/common/CTASection/CTASection'
import Reveal from '../../components/common/Reveal'
import Icon from '../../components/common/iconMap'
import usePageTitle from '../../hooks/usePageTitle'
import { about } from '../../data/pageContent'
import { coreValues } from '../../data/coreValues'
import './About.css'

export default function About() {
  usePageTitle('About Us')
  const { banner, story, mission, vision, marketing } = about
  return (
    <>
      <PageBanner {...banner} breadcrumbs={[{ label: 'About' }]} />

      <section className="section">
        <div className="container about-story">
          <Reveal variant="left">
            <SectionHeading align="left" label={story.label} heading={story.heading} />
            {story.paragraphs.map((p) => <p key={p} className="about-story__p">{p}</p>)}
          </Reveal>
          <Reveal variant="right" delay={150} className="about-story__visual pattern-dark">
            <span>2014</span>
            <small>Growing With Trust</small>
          </Reveal>
        </div>
      </section>

      <section className="section section--light">
        <div className="container grid grid-2">
          <Reveal variant="left" className="mv-card">
            <div className="mv-card__icon"><FaBullseye aria-hidden="true" /></div>
            <h3>{mission.title}</h3>
            {mission.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal variant="right" delay={120} className="mv-card">
            <div className="mv-card__icon"><FaEye aria-hidden="true" /></div>
            <h3>{vision.title}</h3>
            {vision.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal><SectionHeading label={coreValues.label} heading={coreValues.heading} /></Reveal>
          <div className="values-grid">
            {coreValues.items.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} variant="zoom" className="value-card">
                <div className="value-card__icon"><Icon name={v.icon} /></div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal><SectionHeading light label={marketing.label} heading={marketing.heading} subheading={marketing.subheading} /></Reveal>
          <Reveal className="grid grid-2 philosophy">
            {marketing.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  )
}
