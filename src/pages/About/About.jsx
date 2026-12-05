import { FaBullseye } from 'react-icons/fa'
import PageBanner from '../../components/common/PageBanner/PageBanner'
import SectionHeading from '../../components/common/SectionHeading/SectionHeading'
import CTASection from '../../components/common/CTASection/CTASection'
import Reveal from '../../components/common/Reveal'
import StoryChapter from '../../components/common/StoryChapter/StoryChapter'
import Icon from '../../components/common/iconMap'
import usePageTitle from '../../hooks/usePageTitle'
import { about } from '../../data/pageContent'
import { storyIntro, chapters, future, closing } from '../../data/story'
import { coreValues } from '../../data/coreValues'
import './About.css'

export default function About() {
  usePageTitle('About Us')
  const { banner, mission, marketing } = about
  return (
    <>
      <PageBanner {...banner} breadcrumbs={[{ label: 'About' }]} />

      <section className="section">
        <div className="container about-story">
          <Reveal variant="left">
            <SectionHeading align="left" label={storyIntro.label} heading={storyIntro.heading} />
            {storyIntro.paragraphs.map((p) => <p key={p} className="about-story__p">{p}</p>)}
          </Reveal>
          <Reveal variant="right" delay={150} className="about-story__visual pattern-dark">
            <span>2014</span>
            <small>Where It Began</small>
          </Reveal>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">{chapters.map((c) => <StoryChapter key={c.title} {...c} />)}</div>
      </section>

      <section className="section">
        <div className="container">{future.map((c) => <StoryChapter key={c.title} {...c} />)}</div>
      </section>

      <section className="section section--light">
        <div className="container">
          <Reveal variant="zoom" className="mv-card about-mission">
            <div className="mv-card__icon"><FaBullseye aria-hidden="true" /></div>
            <h3>{mission.title}</h3>
            {mission.paragraphs.map((p) => <p key={p}>{p}</p>)}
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

      <section className="section">
        <div className="container">
          <Reveal><SectionHeading label={closing.label} heading={closing.heading} /></Reveal>
          <Reveal className="prose">
            {closing.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <p className="about-closing__signature">{closing.signature}<br />{closing.tagline}</p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  )
}
