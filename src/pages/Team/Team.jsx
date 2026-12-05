import PageBanner from '../../components/common/PageBanner/PageBanner'
import SectionHeading from '../../components/common/SectionHeading/SectionHeading'
import PersonCard from '../../components/common/PersonCard/PersonCard'
import CTASection from '../../components/common/CTASection/CTASection'
import Reveal from '../../components/common/Reveal'
import usePageTitle from '../../hooks/usePageTitle'
import { professionals } from '../../data/group'
import { teamPage, teamGroups } from '../../data/team'
import './Team.css'

export default function Team() {
  usePageTitle('Directors & Professionals')
  return (
    <>
      <PageBanner {...teamPage.banner} breadcrumbs={[{ label: 'Our Team' }]} />
      {teamGroups.filter((g) => g.people.length).map((g) => (
        <section key={g.heading} className="section">
          <div className="container">
            <Reveal><SectionHeading heading={g.heading} /></Reveal>
            <div className="grid grid-3">
              {g.people.map((p, i) => <Reveal key={p.name} delay={(i % 3) * 100}><PersonCard {...p} /></Reveal>)}
            </div>
          </div>
        </section>
      ))}
      <section className="section section--light">
        <div className="container">
          <Reveal><SectionHeading label="Our Strength" heading="Our Professionals" /></Reveal>
          <ul className="team-strength">
            {professionals.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
      <CTASection />
    </>
  )
}
