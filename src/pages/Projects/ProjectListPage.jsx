import SectionHeading from '../../components/common/SectionHeading/SectionHeading'
import PageBanner from '../../components/common/PageBanner/PageBanner'
import ProjectCard from '../../components/common/ProjectCard/ProjectCard'
import CTASection from '../../components/common/CTASection/CTASection'
import Tilt from '../../components/common/Tilt'
import Reveal from '../../components/common/Reveal'
import usePageTitle from '../../hooks/usePageTitle'
import { projectPages, sum, countByLocation, imageDisclaimer, proposedWork } from '../../data/projects'
import './Projects.css'

// Shared layout for the Running and Upcoming project pages.
export default function ProjectListPage({ type }) {
  const page = projectPages[type]
  usePageTitle(page.title)
  const total = sum(page.items)

  return (
    <>
      <PageBanner {...page.banner} breadcrumbs={[{ label: 'Projects' }, { label: page.title }]} />

      <section className="section">
        <div className="container">
          <Reveal className="proj-intro">
            {page.intro.map((p) => <p key={p}>{p}</p>)}
          </Reveal>

          <div className={`grid ${page.items.length === 4 ? 'proj-grid--four' : 'grid-3'}`}>
            {page.items.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 100}>
                <Tilt><ProjectCard
                  name={item.name}
                  location={item.location}
                  count={item.count}
                  text={item.text}
                  image={item.image}
                  gallery={item.gallery}
                  status={type}
                  statusLabel={page.statusLabel}
                  buttonLabel={page.buttonLabel}
                  detailTo={item.details ? `/projects/${type}/${item.id}` : undefined}
                  to={`/contact?interest=${page.interest}&location=${encodeURIComponent(item.interestLocation)}`}
                /></Tilt>
              </Reveal>
            ))}
          </div>

          {page.items.some((item) => item.image) && <p className="proj-disclaimer">{imageDisclaimer}</p>}

          <Reveal className="summary-box">
            <h3>Portfolio Summary</h3>
            <ul>
              {countByLocation(page.items).map(([location, count]) => (
                <li key={location}><span>{location}</span><strong>{count} {count === 1 ? 'Project' : 'Projects'}</strong></li>
              ))}
              <li className="summary-box__total"><span>Total</span><strong>{total}</strong></li>
            </ul>
          </Reveal>
        </div>
      </section>

      {type === 'upcoming' && (
        <section className="section section--light">
          <div className="container">
            <Reveal><SectionHeading label={proposedWork.label} heading={proposedWork.heading} /></Reveal>
            <div className="grid grid-3">
              {proposedWork.items.map((w, i) => (
                <Reveal key={w.location} delay={i * 100} className="proposed-card">
                  <strong>{w.area}</strong>
                  <h3>{w.location}</h3>
                  <p>{w.type}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  )
}
